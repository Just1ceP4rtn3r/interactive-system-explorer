#!/usr/bin/env python3
"""Generic offline smoke check for any single-file Explorer (bespoke or kit).

Needs only Python Playwright (`pip install playwright` in an isolated venv) and a
Chromium/Chrome binary; no Node toolchain. It proves runtime and layout hygiene and
captures screenshots. It does not replace the visual and cognitive review in
references/cognitive-acceptance-rubric.md.

  python3 scripts/verify_bespoke.py --html out.html --out-dir caps --report report.json \
      --nav '.rail [data-chapter]' --scroll-root main \
      --actions states.json

Views come from --routes (comma-separated hashes, e.g. '#00,#01') or --nav (a selector
whose matches are clicked in order); with neither, only the landing view is checked.
--actions points to a JSON list of named interaction states, run at the first viewport:
  [{"name": "ch02-whatif", "steps": [{"click": "#rail [data-i='2']"}, {"check": "#wi2"},
    {"wait": 600}, {"press": "Escape"}, {"eval": "window.scrollTo(0, 0)"}]}]
Exit status is 1 on runtime errors, attempted network requests, page-level horizontal
overflow, content spilling out of its box, or a failed action. Clipped boxes are
reported as warnings because scroll panes clip on purpose; inspect them in screenshots.
"""
import argparse
import json
import pathlib
import re
import shutil
import sys

from playwright.sync_api import sync_playwright

LAYOUT_JS = r"""(limit) => {
  const label = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') +
    (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
  const out = {doc: null, spill: [], clip: []};
  const inScroller = e => {
    for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) {
      const o = getComputedStyle(p).overflowX;
      if (o === 'auto' || o === 'scroll') return true;
    }
    return false;
  };
  const de = document.documentElement;
  if (de.scrollWidth > innerWidth + 1) out.doc = de.scrollWidth + '/' + innerWidth;
  for (const e of document.body.querySelectorAll('*')) {
    if (e.closest('svg') || e.clientWidth === 0) continue;
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height || e.scrollWidth <= e.clientWidth + 2) continue;
    const ox = getComputedStyle(e).overflowX;
    const item = label(e) + ' ' + e.scrollWidth + '/' + e.clientWidth;
    if (ox === 'auto' || ox === 'scroll' || inScroller(e)) continue;  // horizontal scrolling is intended there
    if (ox === 'visible') { if (out.spill.length < limit) out.spill.push(item); }
    else if (ox === 'hidden' || ox === 'clip') { if (out.clip.length < limit) out.clip.push(item); }
  }
  return out;
}"""


def parse_viewports(text):
    sizes = []
    for part in text.split(','):
        m = re.fullmatch(r'\s*(\d+)x(\d+)\s*', part)
        if not m:
            raise SystemExit('bad viewport: ' + part)
        sizes.append((int(m.group(1)), int(m.group(2))))
    return sizes


def default_chrome():
    for name in ('google-chrome', 'chromium', 'chromium-browser'):
        found = shutil.which(name)
        if found:
            return found
    return None


def run_step(page, step, settle):
    if 'click' in step:
        page.click(step['click'])
    elif 'check' in step:
        page.check(step['check'])
    elif 'uncheck' in step:
        page.uncheck(step['uncheck'])
    elif 'press' in step:
        page.keyboard.press(step['press'])
    elif 'eval' in step:
        page.evaluate(step['eval'])
    elif 'wait' in step:
        page.wait_for_timeout(int(step['wait']))
        return
    else:
        raise ValueError('unknown step: ' + json.dumps(step))
    page.wait_for_timeout(settle // 3)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--html', required=True)
    ap.add_argument('--out-dir', required=True)
    ap.add_argument('--report', required=True)
    ap.add_argument('--viewports', default='1440x900,1280x800,1024x768')
    ap.add_argument('--routes', help='comma-separated location hashes')
    ap.add_argument('--nav', help='selector of primary-spine items to click in order')
    ap.add_argument('--scroll-root', help='selector of the inner scroll container; adds a bottom screenshot per view')
    ap.add_argument('--actions', help='JSON file with named interaction states')
    ap.add_argument('--settle', type=int, default=700, help='ms to wait after each navigation')
    ap.add_argument('--chrome', default=default_chrome())
    ap.add_argument('--limit', type=int, default=12, help='max reported boxes per category')
    a = ap.parse_args()

    html = pathlib.Path(a.html).resolve()
    out = pathlib.Path(a.out_dir)
    out.mkdir(parents=True, exist_ok=True)
    actions = json.loads(pathlib.Path(a.actions).read_text()) if a.actions else []
    rep = {'ok': False, 'html': str(html), 'errors': [], 'pageerrors': [], 'externalRequests': [],
           'layout': [], 'warnings': [], 'actions': [], 'screenshots': [], 'browserClosed': False}

    def shot(page, name):
        path = out / (name + '.png')
        page.screenshot(path=str(path))
        rep['screenshots'].append(str(path))

    def layout(page, name):
        r = page.evaluate(LAYOUT_JS, a.limit)
        if r['doc'] or r['spill']:
            rep['layout'].append({'view': name, 'doc': r['doc'], 'spill': r['spill']})
        if r['clip']:
            rep['warnings'].append({'view': name, 'clip': r['clip']})

    def bottom(page, name):
        if a.scroll_root and page.query_selector(a.scroll_root):
            page.eval_on_selector(a.scroll_root, 'e => { e.scrollTop = e.scrollHeight }')
            page.wait_for_timeout(250)
            layout(page, name + '-bottom')
            shot(page, name + '-bottom')
            page.eval_on_selector(a.scroll_root, 'e => { e.scrollTop = 0 }')

    with sync_playwright() as p:
        launch = {'headless': True}
        if a.chrome:
            launch['executable_path'] = a.chrome
        browser = p.chromium.launch(**launch)
        try:
            for i, (w, h) in enumerate(parse_viewports(a.viewports)):
                ctx = browser.new_context(viewport={'width': w, 'height': h})
                page = ctx.new_page()
                page.set_default_timeout(8000)
                page.on('console', lambda m: m.type == 'error' and rep['errors'].append(m.text))
                page.on('pageerror', lambda e: rep['pageerrors'].append(str(e)))

                def guard(route):
                    url = route.request.url
                    if url.startswith(('file:', 'data:', 'blob:', 'about:')):
                        route.continue_()
                    else:
                        rep['externalRequests'].append(url)
                        route.abort()
                page.route('**/*', guard)
                page.goto(html.as_uri())
                page.wait_for_timeout(a.settle)
                views = []
                if a.routes:
                    views = [('route', r.strip()) for r in a.routes.split(',') if r.strip()]
                elif a.nav:
                    views = [('nav', k) for k in range(page.locator(a.nav).count())]
                if not views:
                    name = f'{w}-landing'
                    layout(page, name)
                    shot(page, name)
                    bottom(page, name)
                for kind, v in views:
                    if kind == 'route':
                        page.evaluate('h => { location.hash = h }', v)
                        name = f'{w}-{v.lstrip("#") or "root"}'
                    else:
                        page.locator(a.nav).nth(v).click()
                        name = f'{w}-view{v:02d}'
                    page.wait_for_timeout(a.settle)
                    layout(page, name)
                    shot(page, name)
                    bottom(page, name)
                if i == 0:
                    for act in actions:
                        name = 'state-' + act['name']
                        try:
                            for step in act['steps']:
                                run_step(page, step, a.settle)
                            page.wait_for_timeout(a.settle // 2)
                            layout(page, name)
                            shot(page, name)
                            rep['actions'].append({'name': act['name'], 'ok': True})
                        except Exception as exc:  # report and continue with the next state
                            rep['actions'].append({'name': act['name'], 'ok': False, 'error': str(exc).splitlines()[0]})
                ctx.close()
        finally:
            browser.close()
            rep['browserClosed'] = True

    rep['ok'] = not (rep['errors'] or rep['pageerrors'] or rep['externalRequests'] or rep['layout']
                     or any(not x['ok'] for x in rep['actions']))
    pathlib.Path(a.report).parent.mkdir(parents=True, exist_ok=True)
    pathlib.Path(a.report).write_text(json.dumps(rep, ensure_ascii=False, indent=1))
    summary = {k: (len(v) if isinstance(v, list) else v) for k, v in rep.items() if k != 'html'}
    print(json.dumps(summary, ensure_ascii=False))
    return 0 if rep['ok'] else 1


if __name__ == '__main__':
    sys.exit(main())

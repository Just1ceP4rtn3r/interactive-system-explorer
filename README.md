# Interactive System Explorer

A reusable skill and Preact/TypeScript exhibition shell. Outputs one offline HTML document with a spatial overview, guided narrative, structured inspector, custom micro sandboxes and a synchronized case thread.

## Install and run

Requires Node 20.19+ and Chromium.
    npm install
    node scripts/build_explorer.mjs --project examples/minimal-demo --out /path/to/demo.html
    node scripts/verify_explorer.mjs --html /path/to/demo.html --out-dir /path/to/captures --report /path/to/report.json

The verifier uses /usr/bin/google-chrome when available; otherwise run npx playwright install chromium. Without Node, or for bespoke explorers that do not use the kit hooks, scripts/verify_bespoke.py runs the same runtime, network and layout checks through Python Playwright and captures every spine view plus named interaction states (see its docstring). Open the resulting HTML directly with file://. No server is needed. Keep generated artifacts outside the repository.

## Architecture

    spec.json + optional sandboxes/index.ts
                  ↓ schema/reference validation
    Vite + singlefile ← Preact shell + built-in plugins
                  ↓
             standalone HTML
                  ↓
    ExplorerBus → spatial canvas / inspector / sandbox / transport

shell/types.ts is the API contract; schemas/explorer-spec.schema.json validates data. Custom registry entries override built-ins. Plugins implement mount(container,ctx), update(state), destroy(). The bus owns chapter selection, mode, focus, trace, variants, playback and what-if state. Plugins derive their visuals from state and dispatch only user commands.

Built-ins provide layered-overview, sequence-fsm, predicate-checks and ablation-matrix primitives. For a domain-specific causal demonstration, implement a custom plugin as in the synthetic write-ahead-log example. Review SKILL.md for the six-phase authoring workflow.

The verifier blocks HTTP(S), checks errors and layout at two desktop sizes, traverses chapters/cases and checks visible changes for every protagonist control. Screenshots still require human visual inspection. All example claims are explicitly illustrative.

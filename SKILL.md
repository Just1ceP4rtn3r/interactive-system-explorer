---
name: interactive-system-explorer
description: Build offline single-file interactive system explainers with guided narratives, spatial exploded views, bespoke module sandboxes and synchronized case playback. Use for interactive architecture walkthroughs, mechanism explainers and causal what-if demonstrations.
---

# Interactive System Explorer

Create an offline, single-file explanation whose interactions reveal how a system works. Keep project-specific data outside this skill repository; the included example is synthetic.

## Fixed cognitive skeleton vs. free execution

| Fixed cognitive skeleton | Free technical / visual execution |
|---|---|
| A clear thesis, protagonist/supporting roles and a concrete Case Thread | Module count, chapter count and interaction pacing |
| Macro context → spatial decomposition → selective mechanism depth → case playback → reassembly | Renderer, framework, visual layout and state architecture |
| Single primary navigation spine, Case–Chapter synchronization and contextual What-if disclosure | Spine placement (e.g., left rail), chapter presentation and control styling |
| Concrete concept anatomy, transformation rationale, inspectable artifacts and downstream handoff | Step count, visual metaphor and diagram composition |
| Visible counterfactual consequences and honest provenance | Palette, typography, light/dark theme, evidence drawer or popover |
| Offline portability and visual/cognitive acceptance evidence | Bespoke HTML or starter kit; browser automation and build tooling |

Core invariants across every execution:
- **Single Primary Navigation Spine:** Keep one primary chapter/view spine (e.g., a left GEM rail) rather than repeating competing directory trees across the top bar, stage header and sidebars simultaneously. When the primary spine remains visible, omit redundant stage-top module/breadcrumb bars so the mechanism canvas breathes.
- **Case–Chapter Synchronization:** Keep Case Thread playback synchronized with the chapter spine—Guided playback advances seamlessly through chapters, while Explore mode lets readers scrub or inspect locally without confusing desynchronization.
- **Contextual What-if Disclosure:** Show only the relevant counterfactual assumption(s) on each focused Micro view, reserving multi-assumption toggles for the global or reassembly causal chain.
- **Plain, Rational Technical Writing:** Explain mechanisms like a clear peer engineer (problem, naive gap, concrete mechanism, split rationale, downstream handoff) without cryptic slogans or compressed jargon; see [six principles](references/six-principles.md) and the [acceptance rubric](references/cognitive-acceptance-rubric.md).

## Phase 1 — Essence
Extract the central claim, causal responsibilities and one concrete end-to-end case. Identify factual sources and illustrative assumptions. Apply the [six principles](references/six-principles.md).

## Phase 2 — GEM blueprint
Plan the global view, meaningful spatial decomposition, selective Micro exploration and return to the assembled system. Allocate detail where it resolves a reader's uncertainty and preserve global context while zoomed in. Lock the single primary navigation spine (omitting redundant stage-top module/breadcrumb bars when the spine stays visible), synchronized Case–Chapter progression (Guided chapter advancement vs. local Explore scrubbing), and contextual per-Micro What-if scoping (reserving multi-assumption toggles for global or reassembly views).

## Phase 3 — Autonomous representation research
Investigate the mechanism and choose representations that expose its causal structure. Consult authoritative source material when needed and compare suitable visual primitives using the [representation catalog](references/representation-catalog.md). Predict the visible effect of a meaningful counterfactual before implementing it.

## Phase 4 — Alignment
Use the [blueprint checklist](references/blueprint-proposal-template.md) to align material narrative and design choices that remain open. Existing approval or a locked brief is sufficient; continue routine choices without repeating approval requests.

## Phase 5 — Flexible build
Choose freely between bespoke standalone HTML using SVG, Canvas, D3, Three.js or other suitable techniques, and the Optional Reference Starter Kit below. No particular framework, schema, CSS class or color is required. A light gallery with dark instruments is one aesthetic direction; a cohesive editorial light or dark palette can meet the same standard. Enforce the single primary navigation spine without competing directory or redundant breadcrumb bars, keep Case Thread playback synchronized across Guided and Explore modes, scope What-if toggles contextually per Micro view, and bundle all assets needed for offline use.

## Phase 6 — Visual and cognitive verification
Apply the [outcome-based acceptance rubric](references/cognitive-acceptance-rubric.md). Capture and visually inspect every page/sub-view, including meaningful interaction states. Use the optional verifier or any suitable headless browser/Playwright workflow that demonstrates zero runtime errors, no external network dependencies and clean layout. Fix defects and recheck affected states. Deliver the HTML and verification evidence; publishing or messaging requires user authorization.

## Optional Reference Starter Kit

The kit is an available implementation path, not the definition of an Explorer. Bespoke implementations need not adopt its files, schema or test hooks.

| Resource | Optional use |
|---|---|
| [shell/](shell/) | Reusable navigation, shared state, provenance and sandbox hosting |
| [schema](schemas/explorer-spec.schema.json) and [types](shell/types.ts) | ExplorerSpec v1.0 contract for projects choosing the kit |
| [builder](scripts/build_explorer.mjs) | Validate and bundle a kit project into one HTML |
| [verifier](scripts/verify_explorer.mjs) | Browser checks for the kit's DOM hooks; supplement for custom interactions |
| [minimal demo](examples/minimal-demo/) | Synthetic working example to inspect or adapt |

For the kit path, a separate project uses spec.json and optional sandboxes/index.ts (or .js). Plugins implement mount, update and destroy, consuming the shared bus; optional microWalkthrough and handoffTo fields support selective depth. Preserve the kit contract and hooks when extending that path. Example commands, if useful:

```sh
node scripts/build_explorer.mjs --project <project-dir> --out <output.html>
node scripts/verify_explorer.mjs --html <output.html> --out-dir <captures-dir> --report <report.json>
```

These commands are conveniences, not required tools or substitutes for visual review.

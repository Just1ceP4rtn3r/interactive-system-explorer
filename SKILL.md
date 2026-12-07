---
name: interactive-system-explorer
description: Build offline single-file interactive system explainers with guided narratives, spatial exploded views, bespoke module sandboxes and synchronized case playback. Use for interactive architecture walkthroughs, mechanism explainers and causal what-if demonstrations.
---

# Interactive System Explorer

Create a coherent explanation, not a dashboard. Keep project data outside this skill repository. The included example is synthetic.

## Phase 1 — Input ingestion and essence extraction
Extract one core thesis, 3–7 modules, protagonist versus supporting roles, typed dependencies and a concrete end-to-end Case Thread. Write a module script with concept, mechanism, example and insight. Mark each claim and event verified_fact with a source, or illustrative_scenario. Never imply a synthetic trace is measured evidence. Read [six principles](references/six-principles.md).

## Phase 2 — GEM blueprinting
Plan Macro → Exploded → Micro → Case → Kinetic Reassembly. Explain why the protagonist matters globally before opening its mechanism. Select meaningful depth layers, a case variant and chapter focus sets. Preserve a minimap and breadcrumb in micro mode. Use [blueprint template](references/blueprint-proposal-template.md).

## Phase 3 — Autonomous representation research
For each protagonist, search official project documentation and GitHub for suitable visual metaphors and primitives. Decide whether sequence, state machine, cutaway, numerical trace or ablation best exposes the causal mechanism. Design at least one meaningful counterfactual and predict its visible consequence. Consult [representation catalog](references/representation-catalog.md); use custom plugins when built-ins flatten the explanation. Bundle all dependencies and assets, never runtime CDN resources.

## Phase 4 — Blueprint and design alignment
Present the thesis, narrative sequence, spatial composition, sandbox metaphor, counterfactual and provenance plan for alignment when material choices remain open. Existing explicit approval or a locked contract is sufficient; do not repeat approval requests. Proceed with routine implementation choices within authorized scope.

## Phase 5 — Modular build and integration
Create a separate project containing spec.json and optional sandboxes/index.ts (or .js). Match [schema](schemas/explorer-spec.schema.json) and [interfaces](shell/types.ts). Export sandboxes: Record<string, SandboxFactory>; custom names override built-ins. mount(container,ctx) initializes, update(state) deterministically renders, destroy() releases resources. All plugins consume the bus; never create an independent playback clock.

Install dependencies with npm install. Run:
    node scripts/build_explorer.mjs --project <project-dir> --out <output.html>
The builder validates schema and references and embeds the spec, registry, scripts and styles. Use static imports and embedded assets. Do not rely on fetch, remote fonts, workers, lazy imports, service workers or browser storage for core behavior.

## Phase 6 — Cognitive and visual verification
Run:
    node scripts/verify_explorer.mjs --html <output.html> --out-dir <captures-dir> --report <report.json>
Inspect numbered screenshots, not just metrics. Apply [acceptance rubric](references/cognitive-acceptance-rubric.md). Verify the causal claim, context retention, chapter state, case sync, visible counterfactual changes and reassembly. Fix errors and rerun affected verification. Deliver HTML, evidence and any factual limitations. Publishing or messaging requires the user's authorization.

## Exhibition craft contract
Use the studio canvas, protagonist spotlight, layered cutaway planes, semantic Bezier edges with labels and Case Thread pulses, distinct synthesis ribbon, guided narration, and clickable milestone timeline supplied by the shell. Preserve ExplorerSpec v1.0 and verifier hooks. These are acceptance requirements, not optional decoration; apply the detailed exhibition checks in [acceptance rubric](references/cognitive-acceptance-rubric.md). Flat wireframe cards, unlabeled straight dependency lines, raw snake_case provenance labels and What-if controls without a visible causal consequence are unacceptable.

## Selective case-driven Micro depth
Supporting modules remain lightweight context views. Every protagonist carrying an abstract mechanism or intermediate representation must use one concrete Case Example across 3–4 visual steps: concept anatomy, extraction/transformation rationale with a naive contrast, exact parsed artifact dissection, and output-to-input downstream handoff. In three steps, combine anatomy and dissection without omitting any question. Declare optional microWalkthrough and handoffTo fields; plugins render the selected state.microStep[moduleId] through update(state), using the shared bus rather than an independent clock. The shell owns the step bar and handoff controls; plugin mount receives only sandbox-content. Apply the Phase 6 anti-pattern rejection gate before delivery.

## v2 Exhibition Standard
Ban repeated two-column box-and-line templates across Micro lenses. Each lens must reveal its mechanism through a distinct metaphor: annotated dark code with live memory cells, an SVG state automaton with JSON X-Ray, a live-evaluating logic circuit, or dual-track execution oscilloscope with a numeric gauge. A color or title change does not create a new metaphor.

Zero Duplicate Chrome Law: the shell owns transport Prev/Next, Inspector What-if controls and Reset. Custom sandboxes must not duplicate them. Keep full citations and scenario descriptions in the top Provenance Drawer; use compact badges with source tooltips elsewhere, never multi-line provenance disclaimers in the main stage.

Pair Precision Gallery outer chrome (#f6f7fb / #ffffff) with Obsidian instruments (#0c1220), using .ie-instrument, .ie-code-pane, .ie-logic-stage, .ie-gauge and .ie-xray-split. Use .ie-pill-verified and .ie-pill-demo for quiet evidence labels. Exploded views use isometric translucent strata, layered shadows, glowing causal alignment beams and fanned laminae; verify disjoint projected card bounds at both desktop sizes. A single-row context anchor replaces the vertical minimap, reserving at least 90% of center width for the Micro sandbox. Inspect metaphors and hierarchy visually, in addition to checking runtime metrics.

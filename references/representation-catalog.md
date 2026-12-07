# Representation catalog
Choose the minimum renderer that explains the mechanism. All runtime resources must be bundled.

| Primitive | Source / license | Appropriate use and tradeoff |
|---|---|---|
| Preact | https://github.com/preactjs/preact MIT | Small UI shell |
| React | https://github.com/facebook/react MIT | React Flow integration; larger shell |
| Vite / singlefile | https://github.com/vitejs/vite / https://github.com/richardtallent/vite-plugin-singlefile MIT | Build-time inline packaging; audit public assets |
| D3 | https://github.com/d3/d3 ISC | Scales, shape, traces; selective imports |
| Cytoscape | https://github.com/cytoscape/cytoscape.js MIT | Large 2D graphs; separate depth renderer needed |
| ELK | https://github.com/kieler/elkjs EPL-2.0 | Build-time layered positions; avoid runtime worker fetch |
| React Flow | https://github.com/xyflow/xyflow MIT | Editable graph UI, not automatic exhibition design |
| Three.js | https://github.com/mrdoob/three.js MIT | Volumetric cutaways; embed textures |
| LikeC4 | https://github.com/likec4/likec4 MIT | Architecture authoring reference |
| Mermaid | https://github.com/mermaid-js/mermaid MIT | Pre-rendered sequence SVG |
| XState | https://github.com/statelyai/xstate MIT | Executable machine semantics |
| Scrollama | https://github.com/russellsamora/scrollama MIT | Scroll narrative triggers |
| GSAP | https://github.com/greensock/GSAP custom license | Strong timelines; not strict OSS baseline |

Use SVG lifelines for sequence causality, SVG state nodes for transitions, CSS perspective/translateZ for separated planes, Canvas/D3 for numerical traces, and paired ablation views for matched counterfactuals. Native Web Animations and a single bus clock avoid extra motion dependencies. Runtime inline module scripts with no imports work under file:// in Chromium; external module URLs may fail CORS. Verify the actual delivered artifact.

## Concept-to-artifact walkthrough
For abstract protagonists, use one case throughout: annotated anatomy → transformation pipeline and naive contrast → interactive source-token/field dissector → downstream input map. Combine two related questions for a three-step walkthrough when useful. Supporting modules need only context. Compose .ie-anatomy-grid, .ie-transform-flow, .ie-artifact-card, .ie-compare-split and .ie-handoff-bar; keep the first diagram above the fold. microWalkthrough declares the labels/questions, state.microStep[moduleId] selects the plugin diagram, and handoffTo links the next responsibility. A step-title change alone is not a mechanism change.

## v2 Exhibition Standard
Ban repeated two-column box-and-line templates across Micro lenses. Each lens must reveal its mechanism through a distinct metaphor: annotated dark code with live memory cells, an SVG state automaton with JSON X-Ray, a live-evaluating logic circuit, or dual-track execution oscilloscope with a numeric gauge. A color or title change does not create a new metaphor.

Zero Duplicate Chrome Law: the shell owns transport Prev/Next, Inspector What-if controls and Reset. Custom sandboxes must not duplicate them. Keep full citations and scenario descriptions in the top Provenance Drawer; use compact badges with source tooltips elsewhere, never multi-line provenance disclaimers in the main stage.

Pair Precision Gallery outer chrome (#f6f7fb / #ffffff) with Obsidian instruments (#0c1220), using .ie-instrument, .ie-code-pane, .ie-logic-stage, .ie-gauge and .ie-xray-split. Use .ie-pill-verified and .ie-pill-demo for quiet evidence labels. Exploded views use isometric translucent strata, layered shadows, glowing causal alignment beams and fanned laminae; verify disjoint projected card bounds at both desktop sizes. A single-row context anchor replaces the vertical minimap, reserving at least 90% of center width for the Micro sandbox. Inspect metaphors and hierarchy visually, in addition to checking runtime metrics.

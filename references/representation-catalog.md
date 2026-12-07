# Representation catalog

These are options and tradeoffs, not mandatory recipes. Select a representation for the question it answers, then choose the smallest practical implementation. Native HTML, SVG, CSS and Canvas may be sufficient.

## Visual metaphors

| Option | Explanatory strength | Tradeoff |
|---|---|---|
| 3D/WebGL cutaways | Volumetric structure and camera-led spatial exploration | Camera, occlusion, accessibility and asset complexity |
| CSS 3D isometric strata | Separated responsibilities with readable HTML annotations | Projected bounds and perspective require careful layout |
| SVG automata, circuits or swimlanes | State transitions, predicate evaluation and actor ordering | Large diagrams need selective detail and legible routing |
| Annotated code with live memory cells | Connect concrete syntax to changing runtime structure | Annotation density can obscure the mechanism |
| Source-to-artifact X-Ray | Inspect exact fields or graph elements and their origin | Needs meaningful selection and correspondence highlighting |
| Canvas/D3 simulation or oscilloscope | Continuous behavior, matched traces and numerical consequences | Provide readable values and accessible interaction alternatives |
| Scrollytelling | Guided progression with persistent context | Avoid scroll traps; allow direct navigation and reduced motion |

Use visual depth, motion, typography and contrast to establish hierarchy. Light gallery/dark instrument treatments and cohesive editorial palettes are equally viable when they make the causal explanation clear. No fixed hex values or utility classes are required.

## Library options

The following projects are starting points for research. Consult the selected release's documentation and license when adopting it; inclusion here does not require installation or imply suitability for every task.

| Project | Possible role | Cost or consideration |
|---|---|---|
| [Preact](https://github.com/preactjs/preact) / [React](https://github.com/facebook/react) | Component state and UI composition | Framework weight versus native DOM simplicity |
| [D3](https://github.com/d3/d3) | Scales, shapes and data-driven diagrams | Select modules rather than importing everything |
| [Three.js](https://github.com/mrdoob/three.js) | WebGL scenes and volumetric cutaways | Bundle textures and budget rendering cost |
| [Cytoscape](https://github.com/cytoscape/cytoscape.js) / [React Flow](https://github.com/xyflow/xyflow) | Interactive graphs | Graph defaults still need explanatory design |
| [ELK](https://github.com/kieler/elkjs) | Layered graph layout | Precomputed layout can simplify offline delivery |
| [Mermaid](https://github.com/mermaid-js/mermaid) / [LikeC4](https://github.com/likec4/likec4) | Sequence or architecture authoring | Generated diagrams may need bespoke interaction |
| [XState](https://github.com/statelyai/xstate) | Explicit state-machine behavior | Useful when model complexity warrants it |
| [Scrollama](https://github.com/russellsamora/scrollama) | Scroll-driven narrative triggers | Retain direct navigation |
| [Vite](https://github.com/vitejs/vite) / [singlefile](https://github.com/richardtallent/vite-plugin-singlefile) | Optional bundling into one HTML | Inspect the resulting artifact for external dependencies |

Native Web Animations or CSS transitions can handle motion without an animation library. Whatever the stack, test the delivered file under file://; a development server can conceal missing assets or module-loading restrictions.

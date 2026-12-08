# Phase 6 acceptance rubric

Judge the delivered experience by reader understanding and observed behavior. This rubric applies equally to bespoke implementations and starter-kit projects.

## Unified acceptance protocol: Zero-knowledge learner walkthrough against ground truth

Every deliverable must pass this unified end-to-end walkthrough before release:

1. **Ground-truth side-by-side check:** Open the delivered single-file HTML alongside authoritative source material for the real target system (source repository, architecture specification or paper).
2. **Zero-knowledge learner journey:** Follow the HTML's own guided path strictly as a first-time, zero-knowledge reader—from Global overview → spatial decomposition → each focused Micro lens and counterfactual switch → closed-loop reassembly → evidence drawer—while visually inspecting real screenshots of every page and key interaction state.
3. **Audit across six core dimensions** to verify the explorer helps a newcomer rapidly grasp the developers' core ideas and genuine contributions:
   - **Structure:** Is the central thesis unmistakable, are protagonist mechanisms clearly separated from supporting context, and does the reader always know which layer they occupy?
   - **Interaction:** Is there one unambiguous primary navigation spine, are Case Thread playback and chapter steps synchronized, and do What-if switches and Micro controls behave intuitively without duplicate chrome or dead links?
   - **Prose:** Does every card, annotation and summary read like a rational engineer explaining face-to-face—clear and accessible without compressed jargon, stacked slogans or cryptic shorthand?
   - **Logic & Ground-Truth Fidelity:** Verified against the real project, is the causal chain (`problem → why naive approaches fail → core mechanism → split rationale → downstream handoff`) rigorous without fabricated claims or overstated guarantees?
   - **Visual Comprehension:** Do diagrams, structural/state/probe visuals and live motion make the mechanism legible at a glance rather than hiding concepts inside decorative boxes?
   - **Layered Reveal:** Does the progression from Macro → spatial layers → selective Micro depth → reassembly unfold smoothly without upfront overload or cookie-cutter module repetition?

If any single dimension blocks a zero-knowledge reader from smoothly grasping the core contribution, the deliverable fails acceptance—diagnose the root defect, repair it, and re-verify the affected states.

Record the outcome as an acceptance report: one pass / partial / fail verdict per dimension, the screenshots it rests on, and the remaining defects. A "partial" in any dimension means the deliverable is not yet accepted, and the delivery message must say so.

## Five cognitive questions

1. **Global meaning:** Can the reader state the central thesis, distinguish protagonist contributions from supporting context, and follow one concrete input toward an outcome?
2. **Concept anatomy:** Can the reader point to the concrete parts of an abstract mechanism on that case, rather than merely repeat its name or count?
3. **Transformation rationale:** Can the reader see how the input is extracted or transformed and why this strategy is used instead of a naive alternative?
4. **Artifact structure:** Can the reader inspect the actual resulting fields or graph structure and connect them to their source?
5. **Downstream consequence:** Can the reader trace output into the next responsibility, see the consequence of a changed assumption, and explain the reassembled result?

Apply detailed questions where the mechanism warrants them. Supporting modules can remain contextual; neither a universal step count nor an identical dissector for every module is expected.

## Metaphor variety and anti-boilerplate gate

Reject abstract protagonist views consisting only of opaque totals or text boxes. Reject repeated two-column box-and-line compositions with superficial label or color changes. A meaningful lens reveals a different causal relationship through its representation. Clicking or changing an assumption should visibly affect the relevant structure, state or outcome; changed headings alone are insufficient.

## Plain, rational technical writing gate

Read page cards, Micro annotations and summaries as an engineer explaining the system to a peer. Prose must make clear what problem occurs, why naive approaches miss it, how the design works, why it is structured this way, and what feeds downstream. Fail the copy quality gate if compressed jargon, stacked slogans or riddle-like shorthand force readers to guess the author's intent.

The five questions are a content checklist, not a visible template. Fail the gate when every chapter repeats the same five headed paragraphs, when a chapter's first screen is mostly text, or when the key finding sits below the fold. Lead with the one or two sentences the reader needs at that moment and disclose the rest on demand. Define domain terms and abbreviations (tool names, lattice symbols, IR types) at first use, inline or by hover.

## Spatial depth and kinetic reassembly

Spatial decomposition should reveal responsibility and dependency while preserving module identity. A layered overview whose layers hold only text labels is decoration: show the case's actual artifacts entering, crossing and leaving each layer. Projected planes, labels and connections remain legible without unintended overlaps or clipping. Reassembly visibly reconnects local mechanisms to the end-to-end claim. Depth and motion should explain relationships, with a coherent reduced-motion alternative.

## Zero duplicate chrome and usable context

Audit for **no competing directory bars**: keep one primary chapter/view spine (e.g., a left GEM rail) without duplicated module trees across top bars, stage headers or sidebars, and omit redundant stage-top module/breadcrumb bars when the primary spine stays visible so the mechanism canvas breathes. Keep one Case Thread timeline synchronized with the chapter spine, with a clear synchronized chapter/case indicator across Guided chapter progression and local Explore scrubbing/inspection. Scope counterfactual switches contextually per Micro module (reserving multi-assumption toggles for global or reassembly causal chains). Transport, counterfactual controls and reset each have one clear home: fail the audit when a chapter carries its own play, replay or step-through button alongside the Case Thread transport, or when in-content buttons duplicate spine navigation. Every Micro view keeps a persistent minimap or context strip naming the current layer and the case's position; keyboard focus, action labels and hierarchy remain clear and usable.

## Factual provenance discipline

Verified claims have discoverable sources; synthetic cases and illustrative outcomes remain visibly distinguishable. Use human-readable evidence labels. Full citations and verbose source paths belong in a discreet drawer, popover or equivalent secondary surface, not repeated disclaimers across the visual stage. Do not imply that an illustration is measured evidence or that a demonstration establishes a stronger guarantee than its sources support.

- **Counting units:** Every number names its unit (candidates, obligations, monitors, root causes, findings, test cases). Never place numbers with different units side by side as if they were comparable or additive, and never sum them.
- **Artifact timeline:** When the Case Thread stitches artifacts from more than one run, show each artifact's run or date and disclose any ordering gap, such as a downstream stage that ran before the upstream rerun it appears to consume.
- **Source currency:** Check claims against the current authoritative version; when a brief cites an older draft, follow the current one and say where they differ.
- **Inferred counterfactuals:** A What-if consequence derived from rules or source reading rather than an executed run is labeled as inferred, next to the consequence itself.
- **Leaky fixtures:** If a teaching fixture leaks its answer to a component under test (for example hint comments copied into an LLM prompt), state that the fixture demonstrates the mechanism but cannot measure that component's accuracy.

## Offline portability and runtime behavior

Open the delivered single HTML directly under file:// with network unavailable. Require zero runtime errors, zero attempted external resource requests and no external network dependencies for core behavior. Bundle needed assets and exercise the actual artifact, not only a development preview. Confirm deterministic interaction state, reduced-motion behavior and resource cleanup; close verification browsers after use.

## Mandatory page-by-page screenshot visual audit

Capture and inspect every page and sub-view, including each mechanism lens, spatial decomposition, reassembly, evidence surface and meaningful counterfactual state. Cover the intended display sizes and at least a narrower viewport; desktop examples include 1440×900 and 1280×800. Check typography, hierarchy, whitespace, contrast, control fit, diagram labels, context retention, clipping, unintended overlaps and horizontal overflow.

Review screenshots visually even when automated metrics pass. Use any suitable browser automation or capture workflow; keep evidence of coverage, runtime/network checks and findings. Repair defects and recheck affected states before delivery. A successful build or smoke check alone does not establish visual or cognitive quality.

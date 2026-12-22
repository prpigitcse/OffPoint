# 06 — Neural Model Specifications

**Specification release:** 0.1.1  
**Updated:** 22 December 2026  
**Status:** Responsibility baseline; detailed capabilities require evaluation  
**Project:** OffPoint

## 1. NarrativeLM

### Mission

Transform supplied knowledge and explicit presentation requirements into a coherent presentation narrative and structured content.

### Responsibilities

- Identify topics, concepts and subtopics in the supplied context.
- Organise a logical narrative and slide sequence.
- Generate titles, explanations, summaries and key takeaways.
- Condense or expand supplied material while preserving meaning and qualifications.
- Generate speaker notes when requested.
- Produce LaTeX source for mathematical content where appropriate.
- Attach source references when the input provides provenance.
- Identify missing information, ambiguity and apparent contradictions in the supplied material.
- Distinguish source-derived statements from model-generated connective explanation.

### Non-responsibilities

- Web search or external knowledge retrieval.
- Independent authoritative fact verification.
- HTML, Tailwind CSS or custom CSS layout generation.
- SVG path construction or vector asset editing.
- Animation or renderer configuration.
- DOM manipulation or arbitrary code execution.
- Project persistence and direct PIR mutation.

### Design considerations

NarrativeLM remains a single specialised model executed in a lightweight **two-stage workflow** within an initial **1024-token context** baseline:

- **Stage A — Deck planning:** From a bounded overview of the supplied knowledge and explicit presentation constraints, NarrativeLM proposes a compact deck plan (presentation objective, central message, ordered slide sequence, titles, slide purposes, key concepts, source-section/chunk allocations, concept dependencies and progression constraints). The application validates the plan before use.
- **Stage B — Slide-wise content generation:** NarrativeLM generates each slide individually using its target position/planned count, the required compact **deck outline** from the validated plan, the assigned source chunk/context, applicable constraints, a fixed max-length excerpt from the previous slide (for local continuity only) and relevant provenance.

No fourth neural planner is introduced; the orchestrator controls sequencing, context budgeting, validation and state updates. NarrativeLM must obey explicit UI constraints, preserve source fidelity and never silently turn a plausible explanation into a sourced fact or invent content to fill slides. Extending NarrativeLM to **2048 tokens** remains a conditional fallback if evaluation shows repetition or unnecessary content caused by context limits.

## 2. CanvasMind

### Mission

Translate structured slide content and visual constraints into a coherent visual composition that the application can represent and render.

### Responsibilities

- Select suitable layout patterns and construct layouts using flexbox, grid, spacing, sizing and positioning utilities.
- Select approved **Tailwind CSS** utility classes from the controlled vocabulary.
- Apply typography, colours, backgrounds, borders, shadows, rounded corners and responsive behaviour via Tailwind utilities and shared design tokens.
- Establish visual hierarchy, alignment, spacing, balance and consistent visual styling across slides.
- Reuse approved styling patterns and component conventions.
- Define component identities, positions, dimensions and relationships.
- Prefer existing Tailwind utility classes and approved design tokens over generating custom CSS; request custom CSS only when utility classes are genuinely insufficient.
- Determine where an image slot, structured vector asset or protected layout component is appropriate.
- Request SVGGen assets when structured vector content is required.
- Specify supported GSAP animation behaviour and stable animation targets.
- Modify existing Tailwind classes, design-token references and layout properties during prompt-based editing, preferring targeted local changes over regenerating whole slides.
- Respect editability classifications and slot boundaries in the current PIR.

### Non-responsibilities

- Authoritative factual research.
- Rewriting the narrative unless explicitly tasked and routed to an appropriate content operation.
- Generating or controlling Tailwind build configuration, compilation processes or stylesheet pipelines.
- Creating or redefining the application's design-token schema or supported token vocabulary.
- Generating arbitrary unvalidated CSS or unsupported Tailwind utility classes.
- Generating arbitrary executable JavaScript.
- Direct DOM access or browser automation.
- Direct persistent PIR mutation.
- Forcing Tailwind utility classes onto every SVGGen vector element (SVGGen keeps structured vector IR control).
- Native PixiJS scene generation in the MVP.
- Three.js scene generation or integration; Three.js is dropped from the current direction.
- General-purpose 3D scene authoring.

### Design considerations

CanvasMind operates on structured content and constraints, not raw unbounded user text alone. It should use a bounded component/layout vocabulary, an allowlisted Tailwind utility vocabulary and shared design tokens. Animation specifications should target stable component wrappers. Replacing an image asset inside a slot or adjusting Tailwind utility classes must not invalidate the timeline target, clipping, layout bounds or component identity.

## 3. SVGGen

### Mission

Generate and modify editable vector graphics through a structured vector representation.

### Responsibilities

- Diagrams and flowcharts.
- Technical illustrations.
- Icons and simple infographic elements.
- Shapes, paths, connectors, labels and groups.
- Vector styling and layout within a bounded vector canvas.
- Targeted modifications to existing vector assets.
- Maintain stable element IDs and references where practical.

### Non-responsibilities

- Full slide composition.
- Presentation narrative generation.
- Full HTML page generation.
- Native 3D scene generation.
- Arbitrary script execution.
- Direct persistent project mutation.

### Vector representation

SVGGen should produce structured vector IR, not rely exclusively on unrestricted raw SVG strings. It retains control over vector-specific properties such as geometry, paths, connectors, fills and strokes. SVGGen is not required to emit Tailwind utility classes for every vector element; Tailwind may style surrounding SVG containers and shared presentation chrome. SVG.js is the application-side construction/manipulation adapter. The accepted vector representation must be validated before rendering.

## 4. Model size and architecture

Approximately **100–200M parameters** per model is the initial experimental baseline. The planned scaling path allows gradually increasing **SVGGen** and **NarrativeLM** up toward **~300M parameters** *only after* empirical evaluation shows model capacity is the bottleneck. Each model may use a different architecture family, vocabulary size or decoding strategy; the initial context baseline is **1024 tokens** across all three models (with a conditional **2048-token** extension path for NarrativeLM if evaluation warrants it). Prefer RoPE (or ALiBi) over learned absolute positional embeddings as a design choice compatible with later context-extension experiments (note that RoPE/ALiBi does not imply automatic context extension without training and validation). Final choices must be based on task-specific evaluation and compute constraints.

## 5. Collaboration model

The three models do not collaborate by exchanging free-form conversational messages. The deterministic orchestrator decomposes work and routes model-specific requests. Accepted outputs are represented in the application through validated state changes and the shared PIR.

## 6. Capability validation

A model responsibility is not considered implemented merely because it has a schema. Each capability needs representative training/evaluation examples, measurable acceptance criteria and a baseline comparison. The MVP should use deterministic fallbacks or templates where a model capability is not yet reliable.

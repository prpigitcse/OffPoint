# 05 — System Architecture

**Specification release:** 0.1.1  
**Updated:** 22 December 2026  
**Status:** Proposed MVP architecture  
**Project:** OffPoint

## 1. Architectural overview

The MVP is organised into six logical layers:

1. User interface and project interaction.
2. Input validation, document parsing and classical NLP.
3. Deterministic orchestration and model-specific adapters.
4. Specialised neural models.
5. Application state, PAP, Action Engine and rendering.
6. Persistence, assets and revision history.

These are logical boundaries, not necessarily separate deployable services.

## 2. High-level generation flow

```mermaid
flowchart TD
    UI[Presentation UI]
    INPUT[Constraints + explanation + required MD/TXT]
    MEDIA[Optional user image assets]
    PARSE[Validation, document parser and classical NLP]
    BRIEF[Presentation brief and bounded knowledge context]
    ORCH[Deterministic orchestrator]
    NA[NarrativeLM adapter]
    N[NarrativeLM]
    NV[Model-specific output validation and PAP mapping]
    PAP[Presentation Action Protocol]
    AE[Action Engine]
    PIR[(Presentation IR)]
    CA[CanvasMind adapter]
    C[CanvasMind]
    SA[SVGGen adapter]
    S[SVGGen]
    ST[Deterministic style tooling: validate + compile CSS artifact]
    R[HTML + compiled Tailwind CSS/CSS + SVG.js + GSAP + MathJax]
    STORE[(Project, source, assets and revision storage)]

    UI --> INPUT
    UI --> MEDIA
    INPUT --> PARSE
    PARSE --> BRIEF
    BRIEF --> ORCH
    ORCH --> NA --> N --> NV --> PAP --> AE --> PIR
    PIR --> ORCH
    ORCH --> CA --> C
    C --> NV
    C -. optional vector request .-> SA --> S
    S --> NV
    MEDIA --> STORE
    AE --> STORE
    PIR --> ST --> R
    PIR --> R
    R --> UI
    STORE --> UI
```

The diagram is conceptual. In an implementation, NarrativeLM output, CanvasMind composition and SVGGen asset output may be validated and applied in separate task transactions. The key state boundary is that validated PAP operations pass through the Action Engine before updating PIR.

## 3. User interface layer

Responsibilities:
- Project dashboard and project lifecycle actions.
- Structured presentation constraints.
- Natural-language explanation field.
- Required `.md`/`.txt` knowledge-file upload.
- Separate optional raster-image upload for presentation assets.
- Generation status, preview and presentation navigation.
- Manual text editing.
- Designated image-slot replacement.
- Prompt-based AI editing.
- Undo/redo and revision history.

## 4. Input processing layer

Components:
- Input and file validator.
- Markdown parser.
- Plain-text parser.
- Section/paragraph segmenter.
- Lightweight classical NLP utilities.
- Provenance index.
- Bounded knowledge-context builder.
- Raster image asset validator and registry.

Knowledge-file ingestion and presentation-image uploads are separate workflows and must remain separate in the UI and data model.

## 5. Deterministic intelligence layer

Components:
- Presentation brief normaliser.
- Task decomposer and dependency manager.
- Capability registry and model router.
- Model-specific request adapters.
- Output decoders and validators (including Tailwind utility-class allowlist and design-token validation).
- Deterministic mapping from application-owned design tokens to supported utilities and CSS custom properties.
- Deterministic style tooling that validates utility classes and design-token references, prepares stylesheet inputs, invokes Tailwind compilation, verifies CSS artifact completeness and attaches the compiled stylesheet to the presentation build (without mandating a single Tailwind v4-specific safelisting mechanism).
- Mapping from validated model output to PAP operations.

No fourth neural planning model or separate neural design-token model is required for the MVP. Deterministic code controls task decomposition, routing, dependencies, token mapping, retry policy and state transitions.

## 6. Specialised neural model layer

- **NarrativeLM:** source-grounded narrative and content (two-stage workflow: validated compact deck plan, then slide-wise generation).
- **CanvasMind:** Tailwind CSS-based visual composition using approved utility classes, shared design tokens and supported animation specifications.
- **SVGGen:** structured vector assets.

Each model has its own request schema, output schema, tokenizer and adapter. A shared application IR does not make their neural inputs interchangeable.

## 7. Application state and action execution layer

Core components:
- Presentation IR and schema versioning.
- Presentation Action Protocol.
- Schema registry and reference validator.
- Editability-policy checks.
- Action Engine.
- Transaction/rollback mechanism.
- Revision event generation.

**State flow:** model-specific output → model adapter and output validation → mapping to PAP operations → Action Engine validation and application → updated PIR → renderer and persistence.

The models do not directly write project files, mutate persistent PIR or run arbitrary code.

## 8. Rendering layer

MVP rendering baseline:
- HTML for presentation structure.
- Tailwind CSS for primary styling and design control, with neural generation (CanvasMind) separated from deterministic style validation/compilation tooling and the renderer.
- Compiled, validated CSS artifact produced deterministically from approved stylesheet inputs (generated class manifest, generated source files, controlled build input or another deterministic method — no single Tailwind v4-specific safelisting mechanism is mandated).
- CSS for custom styling where utility classes are insufficient (scoped and validated).
- SVG.js for constructing and manipulating supported vector content from SVGGen's structured vector IR.
- GSAP for supported animation behaviour targeting stable containers.
- MathJax for LaTeX typesetting.

The application owns the design-token schema and supported vocabulary. Tailwind CSS complements rather than replaces SVG.js, GSAP, MathJax or necessary custom CSS. It does not replace SVGGen's structured vector representation.

PixiJS is deferred. Three.js has been dropped from the current OffPoint direction. The current product does not require a native 3D engine. HTML, Tailwind CSS, scoped CSS and SVG may support visual treatments or pseudo-3D effects where feasible, but these must not become a hidden dependency on a 3D runtime.

## 9. Persistence layer

Stores:
- Project metadata and explicit constraints.
- Canonical Presentation IR.
- Original knowledge files and derived indexes.
- User-uploaded media assets.
- SVGGen structured vector assets.
- Model/generation metadata needed for reproducibility.
- Revision snapshots and operation history.
- Rendered HTML output or reproducible build data.

The storage technology and deployment topology remain open.

## 10. Editing flow

### Prompt-based edit

1. Read current PIR and the selected target state.
2. Decompose the request into a task type.
3. Route to the relevant model adapter.
4. Build that model's specific request.
5. Validate model output and map the proposal to PAP operations.
6. Apply only permitted operations through the Action Engine.
7. Save a revision and re-render affected parts.

### Direct image replacement

1. Validate the uploaded raster image.
2. Confirm the target is a replaceable image slot.
3. Create/register the new asset version.
4. Propose an asset-reference replacement operation.
5. Validate slot policy and preserve layout/animation bindings.
6. Commit the asset reference and revision atomically.

## 11. Architectural invariants

- PIR is the canonical application state.
- Rendered HTML is derived output.
- Models have independent neural contracts.
- CanvasMind uses validated Tailwind utility classes and application-owned design tokens rather than controlling build configuration or emitting arbitrary unvalidated CSS or utility classes.
- Deterministic style tooling validates and compiles stylesheet artifacts; the renderer consumes only compiled, validated CSS.
- The orchestrator is deterministic.
- PAP operations are validated before execution.
- Direct image replacement is restricted to designated slots.
- Animation targets stable component containers, not replaceable asset nodes.
- Prompt-based editing remains supported in the MVP.
- No PixiJS or native 3D runtime is required for MVP completion.

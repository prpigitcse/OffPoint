# 05 — System Architecture

**Status:** Proposed architecture
**Project:** OffPoint

## 1. Architectural overview

The system consists of six logical layers.

1. User interface.
2. Deterministic intelligence and orchestration.
3. Specialised neural models.
4. Application data and action execution.
5. Rendering.
6. Persistence and project management.

## 2. High-level flow

```mermaid
flowchart TD
    UI[Presentation UI]
    INPUT[Structured constraints + user explanation + MD/TXT]
    NLP[Classical NLP and document parser]
    ORCH[Deterministic orchestrator]
    N[NarrativeLM]
    C[CanvasMind]
    S[SVGGen]
    PIR[Presentation IR]
    PAP[Presentation Action Protocol]
    ENGINE[Action Engine and validation]
    RENDER[HTML renderer]
    STORE[Project and revision storage]

    UI --> INPUT
    INPUT --> NLP
    NLP --> ORCH
    ORCH --> N
    N --> PIR
    PIR --> ORCH
    ORCH --> C
    C --> PIR
    C --> S
    S --> PIR
    PIR --> PAP
    PAP --> ENGINE
    ENGINE --> RENDER
    ENGINE --> STORE
    STORE --> UI
```

This is a conceptual flow. Tasks may execute in parallel where dependencies permit. The models do not need to execute in a fixed linear sequence for every request.

## 3. User interface layer

Responsibilities:
- Project dashboard.
- Presentation creation constraints.
- User explanation field.
- MD/TXT upload.
- Generation status and preview.
- Manual text editing.
- Prompt-based visual editing.
- Revision history.

## 4. Deterministic intelligence layer

Components:
- Input normaliser.
- Markdown/TXT parser.
- Classical NLP utilities.
- Presentation brief builder.
- Task decomposer.
- Dependency manager.
- Model router.
- Model-specific request adapters.

No dedicated neural planner is required initially. Routing and validation should be deterministic.

## 5. Neural model layer

- NarrativeLM: content and narrative.
- CanvasMind: composition and visual scene specifications.
- SVGGen: vector graphics.

Each model has a separate tokenizer and dedicated input/output contract unless experiments demonstrate a clear reason to share components.

## 6. Application execution layer

- Presentation IR.
- Presentation Action Protocol.
- Schema registry.
- Action Engine.
- Reference and constraint validation.
- Transaction and rollback.
- Revision event generation.

## 7. Rendering layer

HTML/CSS is the primary presentation output. SVG.js, PixiJS, Three.js, GSAP and MathJax are specialised rendering technologies, subject to implementation validation.

## 8. Persistence layer

Stores:
- Project metadata.
- Canonical Presentation IR.
- Uploaded source files.
- Generated assets.
- Model and generation metadata.
- Revision snapshots.
- Operation history.
- Rendered HTML build outputs.

## 9. Architectural boundary

The shared Presentation IR is an application-level contract. It does not imply that all models receive the same input structure. Model adapters translate between the IR/application state and each model's specialised contract.

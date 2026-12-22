# OffPoint — Phase 01: Architecture and Specification

**Specification release:** 0.1.1  
**Updated:** 22 December 2026  
**Status:** Provisionally reviewed  
**Project:** OffPoint — Specialised Neural Presentation Generation System

## Purpose

Phase 01 defines the initial product boundary, system architecture, specialised model responsibilities, model-specific contracts, input pipeline, Presentation Intermediate Representation (PIR), action execution, rendering and editing, persistence, training strategy, and evaluation approach.

This release consolidates the current MVP decisions. Agreed product boundaries are recorded as decisions; implementation details that have not yet been validated remain proposals or open questions. The package is not a claim that every schema or implementation choice is final.

## Product statement

OffPoint transforms **user-supplied knowledge** into structured, visually composed and editable HTML presentations using three specialised neural models:

- **NarrativeLM** — presentation narrative and content.
- **CanvasMind** — visual composition and layout.
- **SVGGen** — structured, editable vector graphics.

The models collaborate through deterministic orchestration and application-level representations. Each model keeps its own specialised request and response contract and tokenizer strategy.

## Document index

| File | Purpose |
|---|---|
| [01-project-scope.md](01-project-scope.md) | Product goals, boundaries, workflow and principles |
| [02-supported.md](02-supported.md) | MVP-supported inputs, generation, editing and output |
| [03-deferred.md](03-deferred.md) | Features outside the MVP and promotion criteria |
| [04-limitations-risks.md](04-limitations-risks.md) | Technical limits, risks and mitigations |
| [05-system-architecture.md](05-system-architecture.md) | System layers, components and data flow |
| [06-model-specifications.md](06-model-specifications.md) | Responsibilities of NarrativeLM, CanvasMind and SVGGen |
| [07-model-contracts.md](07-model-contracts.md) | Separate model-specific request and response contracts |
| [08-input-and-classical-nlp.md](08-input-and-classical-nlp.md) | UI constraints, source ingestion, media uploads and classical NLP |
| [09-presentation-ir.md](09-presentation-ir.md) | Canonical application-level presentation representation |
| [10-orchestration-and-actions.md](10-orchestration-and-actions.md) | Task planning, routing, PAP and controlled state changes |
| [11-rendering-and-editing.md](11-rendering-and-editing.md) | HTML renderer, editing modes, image slots and animation boundaries |
| [12-project-storage-and-versioning.md](12-project-storage-and-versioning.md) | Project lifecycle, persistence and revision history |
| [13-training-and-tokenisation.md](13-training-and-tokenisation.md) | Model training and tokenizer experiments |
| [14-datasets-and-evaluation.md](14-datasets-and-evaluation.md) | Dataset preparation, metrics and evaluation gates |
| [15-release-and-open-source.md](15-release-and-open-source.md) | Repository, licensing and release strategy |
| [16-open-questions-and-approval.md](16-open-questions-and-approval.md) | Remaining decisions and Phase 01 completion checklist |

## What changed in 0.1.1

- Dropped Three.js from the current architecture and deferred PixiJS; neither is a required MVP rendering dependency.
- Simplified the rendering stack to HTML, Tailwind CSS (primary styling and design control), scoped CSS (where utility classes are insufficient), SVG.js, GSAP and MathJax.
- Integrated Tailwind CSS utility-based composition and an application-owned design-token system into CanvasMind, its model contract and the Presentation IR, separating neural generation from deterministic validation/compilation tooling and compiled CSS rendering (without mandating a specific Tailwind v4 safelisting mechanism).
- Kept SVGGen's structured vector IR independent of per-element Tailwind classes and preserved GSAP's stable-container animation rule across styling edits.
- Refined the training recommendations: FP32 model parameters and optimizer updates, BF16 autocast on compatible hardware (FP16 autocast + gradient scaling fallback), 8-bit AdamW (`bitsandbytes`) as an experimentally evaluated option, hardware-aware PyTorch SDPA attention (FlashAttention when supported; compatible fallback including NVIDIA T4), 1024-token initial context baseline (RoPE/ALiBi preferred without implying automatic extension), and gradual scaling of SVGGen and NarrativeLM toward ~300M only after empirical checks.
- Upgraded NarrativeLM to a lightweight two-stage workflow (same specialised model): Stage A validated compact deck planning (reconciling `slide_count` with source material), followed by Stage B slide-wise generation with the required compact deck outline, assigned source chunk, fixed max-length previous-slide excerpt and conditional 2048-token fallback.
- Retained prompt-based AI editing as an MVP capability.
- Added user-uploaded raster images for designated replaceable image slots, separate from mandatory knowledge-file uploads.
- Distinguished replaceable image slots, AI-managed structured visuals and protected layout/animation components.
- Established the stable-container animation rule: animations target the component wrapper/container, not the replaceable image asset.
- Recorded a minimal editability policy for the MVP while deferring richer component-level editing/customisation controls.
- Clarified that model outputs are proposals converted into validated PAP operations before the Action Engine updates PIR.
- Reconciled the 17 documents around one MVP boundary and one package version.

## Status vocabulary

- **Agreed:** A product or architectural decision explicitly established in design discussion.
- **MVP:** Included in the first implementation scope.
- **Proposed:** A recommended design that still requires implementation review or validation.
- **Open:** Not yet decided.
- **Deferred:** Excluded from the MVP; may be considered in a later scope.

## Governing principles

1. User-provided knowledge is the only factual knowledge source in the MVP.
2. At least one `.md` or `.txt` knowledge file is mandatory for presentation generation. The explanation field is additional context, not a substitute.
3. The three neural models remain specialised and use separate model-specific contracts.
4. There is no universal neural-model request envelope.
5. The shared PIR is an application-level representation, not a shared neural input schema.
6. Deterministic orchestration controls model routing, task dependencies and state changes.
7. Model output is validated and applied through PAP and the Action Engine; models do not execute arbitrary code or directly mutate persistent state.
8. Prompt-based editing remains in the MVP. Direct image replacement is limited to explicitly designated image slots.
9. Replacing an image must not change its component identity, layout frame or animation binding. Animations target stable containers, not replaceable assets.
10. Build the smallest useful MVP and validate model capability empirically rather than assuming it from parameter count.

## Review guidance

- Treat illustrative JSON as conceptual examples, not frozen schemas.
- Resolve schema details through experiments and implementation review.
- Keep model-specific contracts independent even where fields appear similar.
- Preserve provenance from generated content to source documents where practical.
- Do not add infrastructure merely because it may be useful in a future release.
- Record any scope change consistently across the affected documents.

## Acronyms and abbreviations

| Term | Meaning |
|---|---|
| `AI` | Artificial Intelligence |
| `ALiBi` | Attention with Linear Biases (positional bias method) |
| `API` | Application Programming Interface |
| `BF16` | Brain Floating Point 16-bit (reduced mantissa, FP32-like exponent range) |
| `BPE` | Byte-Pair Encoding (subword tokenisation algorithm) |
| `CDN` | Content Delivery Network |
| `CSS` | Cascading Style Sheets |
| `DOCX` | Microsoft Word Open XML Document format |
| `DOM` | Document Object Model |
| `EPUB` | Electronic Publication (e-book format) |
| `FP16` | IEEE 754 16-bit Half-Precision Floating Point |
| `FP32` | IEEE 754 32-bit Single-Precision Floating Point |
| `GIF` | Graphics Interchange Format |
| `GPU` | Graphics Processing Unit |
| `GSAP` | GreenSock Animation Platform (JavaScript animation library) |
| `HTML` | HyperText Markup Language |
| `ID` | Identifier (such as `slide_id`, `component_id` or `asset_id`) |
| `IR` | Intermediate Representation (see also `PIR` and `Vector IR`) |
| `JPEG` / `JPG` | Joint Photographic Experts Group (raster image format) |
| `JSON` | JavaScript Object Notation |
| `JSONL` | JSON Lines (one JSON record per line, such as `history.jsonl`) |
| `LaTeX` | Markup language for mathematical and document typesetting |
| `LM` | Language Model (as in `NarrativeLM`) |
| `MD` | Markdown (`.md` text format) |
| `MIME` | Multipurpose Internet Mail Extensions (media/content type identifier) |
| `MVP` | Minimum Viable Product |
| `NLP` | Natural Language Processing |
| `OCR` | Optical Character Recognition |
| `ODT` | OpenDocument Text format |
| `PAP` | Presentation Action Protocol (OffPoint's typed state-mutation protocol) |
| `PDF` | Portable Document Format |
| `PIR` | Presentation Intermediate Representation (OffPoint's canonical application state) |
| `PNG` | Portable Network Graphics (raster image format) |
| `PPTX` | Microsoft PowerPoint Open XML Presentation format |
| `RAKE` | Rapid Automatic Keyword Extraction |
| `RoPE` | Rotary Positional Embedding |
| `SDPA` | Scaled Dot-Product Attention (PyTorch's portable attention interface) |
| `SVG` | Scalable Vector Graphics |
| `TF-IDF` | Term Frequency–Inverse Document Frequency |
| `TXT` | Plain Text (`.txt` file format) |
| `UI` | User Interface |
| `Vector IR` | Structured vector Intermediate Representation emitted by SVGGen |
| `WebP` | Web Picture (modern raster image format) |

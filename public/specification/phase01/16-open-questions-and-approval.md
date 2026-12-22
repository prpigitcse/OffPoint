# 16 — Open Questions and Phase 01 Approval

**Specification release:** 0.1.1  
**Updated:** 21 December 2026  
**Status:** Review checklist  
**Project:** OffPoint

This document separates established decisions from unresolved implementation questions. An unchecked item is not necessarily a blocker for every prototype; it identifies work that must be resolved before the affected capability is treated as stable.

## A. Product and UI

- [x] OffPoint converts user-supplied knowledge into structured HTML presentations.
- [x] At least one `.md` or `.txt` knowledge file is mandatory for generation.
- [x] The natural-language explanation is additional context, not a substitute for the knowledge file.
- [x] Structured UI values are authoritative for the fields they represent.
- [x] Optional primary and secondary colour selection may be provided.
- [ ] Decide whether slide count is exact or a target.
- [ ] Finalise UI defaults and which fields are optional.
- [ ] Define conflict messaging when free text contradicts a structured constraint.

## B. Knowledge and media input

- [x] MVP knowledge sources are user supplied only.
- [x] Initial knowledge formats are `.md` and `.txt`.
- [x] External web/academic search is deferred.
- [x] User presentation images are a separate media-asset input, not a knowledge source.
- [x] Initial raster image formats are PNG, JPEG/JPG and WebP.
- [ ] Define knowledge-file count and size limits.
- [ ] Define image size and dimension limits.
- [ ] Define behaviour for oversized knowledge context.
- [ ] Finalise parser support and provenance representation.
- [ ] Define asset retention and deletion behaviour.

## C. Model architecture and contracts

- [x] Three specialised models: NarrativeLM, CanvasMind and SVGGen.
- [x] Each model has its own input/output contract.
- [x] No universal neural-model request envelope.
- [x] Model-specific adapters handle serialization, tokenisation, inference and validation.
- [ ] Finalise model task vocabularies and schema versions.
- [ ] Select architecture families and context lengths through experiments.
- [ ] Establish model-size and compute experiment plans.
- [ ] Select tokenizer algorithms and vocabulary sizes through benchmarks.

## D. Presentation IR and editability

- [x] PIR is the canonical application-level representation, not a shared neural input schema.
- [x] Content and composition should be separated and linked by stable IDs.
- [x] Styling separates allowlisted Tailwind utility classes, design-token references, theme config and optional scoped custom CSS references without replacing semantic properties or SVGGen vector IR.
- [x] Replaceable image slots are distinct from AI-managed structured visuals and protected components.
- [x] Direct image replacement is limited to explicitly designated image slots.
- [x] Replacing an image preserves the stable component/container and its layout/animation references.
- [x] Animations target stable containers, not replaceable image assets.
- [ ] Approve the complete top-level PIR schema.
- [ ] Finalise content block and component types.
- [ ] Finalise the design-token schema, scale values and CSS custom property naming rules.
- [ ] Finalise the minimal MVP editability-policy vocabulary.
- [ ] Define responsive layout representation and schema migration rules.
- [ ] Define provenance behaviour when content blocks are split or merged.

## E. Orchestration and execution

- [x] Deterministic orchestration handles task decomposition, routing and dependencies.
- [x] Task decomposition and PAP action generation are separate responsibilities.
- [x] Model outputs are proposals and must be validated before state changes.
- [x] PAP and the Action Engine are the controlled path for PIR mutation.
- [ ] Finalise task graph schema and capability registry.
- [ ] Finalise PAP operation schemas and versioning.
- [ ] Define transaction, rollback, timeout and retry behaviour.
- [ ] Define security allowlists for renderer operations.

## F. Rendering and editing

- [x] HTML is the initial output format.
- [x] MVP rendering baseline is HTML, Tailwind CSS (primary styling and design control), scoped CSS (where needed), SVG.js, GSAP and MathJax.
- [x] CanvasMind uses a controlled Tailwind utility-class allowlist and design tokens rather than arbitrary unvalidated classes or CSS.
- [x] SVGGen keeps structured vector IR control and is not forced to emit Tailwind classes for every vector element.
- [x] Three.js has been dropped from the current OffPoint direction.
- [x] PixiJS is deferred from the MVP.
- [x] Manual text editing is included.
- [x] Prompt-based AI editing remains in the MVP.
- [x] Direct image replacement is included for designated slots.
- [ ] Finalise the approved Tailwind CSS utility allowlist, responsive breakpoints and build-time safelist/compiled-stylesheet strategy.
- [ ] Define contrast/validation rules for user-selected primary and secondary theme colours (CSS custom properties).
- [ ] Define scoping and review boundaries for optional custom CSS references.
- [ ] Finalise supported GSAP animation primitives.
- [ ] Define prompt-edit acceptance and preview/confirmation behaviour.
- [ ] Define renderer sanitisation and performance limits.

## G. Storage and project history

- [x] PIR and referenced assets are canonical project state; HTML is derived output.
- [x] Revision history must preserve asset versions referenced by snapshots.
- [ ] Decide local-first versus server-backed MVP storage.
- [ ] Choose metadata and asset storage technologies.
- [ ] Define snapshot frequency and history retention.
- [ ] Define backup, recovery and deletion semantics.

## H. Training and evaluation

- [x] Model-specific datasets and task-specific evaluation are required.
- [x] The 100–200M parameter range is the initial starting baseline, with gradual empirical scaling planned toward ~300M for SVGGen and NarrativeLM only after evaluation confirms capacity is the bottleneck.
- [x] Initial training baseline uses BF16 (FP32 master weights + autocast on Ampere+ GPUs; FP16 fallback on older GPUs), 8-bit AdamW (`bitsandbytes`) and a 1024-token context across all models.
- [x] NarrativeLM generates slide-wise using deterministically/classically partitioned per-slide source chunks and a fixed max-length previous-slide excerpt, with a conditional fallback to 2048-token context if repetition or unnecessary content is caused by context limits.
- [ ] Confirm fixed max-length token budget for the previous-slide excerpt, chunk merge/split rules and whether a compact deck outline is always included.
- [ ] Confirm RoPE (or ALiBi) configuration and continued-training strategy if NarrativeLM scales to 2048 tokens.
- [ ] Define initial datasets and licensing policy for each model.
- [ ] Define tokenizer benchmarks.
- [ ] Define Tailwind allowlist validity, compiled-CSS coverage and targeted edit-locality benchmarks for CanvasMind.
- [ ] Define minimum model and end-to-end evaluation gates.
- [ ] Define cloud GPU budget and experiment schedule.
- [ ] Define local inference targets.

## Phase 01 completion criteria

Phase 01 may be considered complete when:

1. MVP scope and exclusions are unambiguous.
2. Responsibilities of all three models are bounded.
3. Model-specific contracts are stable enough to create representative datasets.
4. PIR and PAP are sufficiently specified to implement the application core.
5. Input, knowledge ingestion and media-asset boundaries are defined.
6. Rendering, editing and image-slot safety rules are clear.
7. Persistence and revision requirements are actionable.
8. Training and evaluation plans have measurable next steps.
9. Major risks and unresolved decisions are recorded.

**Approval status:** Version 0.1.1 is prepared for user review. Overall Phase 01 approval remains pending.

# 04 — Limitations and Risks

**Specification release:** 0.1.1  
**Updated:** 21 December 2026  
**Status:** Risk register baseline  
**Project:** OffPoint

## 1. Small-model capability

Models in the approximate 100–200M parameter initial baseline (with gradual empirical scaling planned toward ~300M for SVGGen and NarrativeLM only after evaluation) may struggle with long-range reasoning, complex instructions, robust mathematical derivation, detailed layout planning and consistent structured output.

**Mitigations:**
- Keep each model's task narrow.
- Use small, explicit model-specific contracts.
- Bound the context supplied to each model.
- Use structured decoding and deterministic validation where practical.
- Benchmark each capability independently.
- Compare against rule-based and larger-model baselines.
- Change architecture or model size only when experiments justify it.

Parameter count is not a quality guarantee.

## 2. Structural validity is not semantic correctness

A schema-valid output may still be incorrect, incomplete, irrelevant or visually poor. Validate separately:

- Schema and grammar compliance.
- ID and reference integrity.
- Semantic correctness.
- Source fidelity.
- Visual quality and content fit.
- Accessibility and responsive behaviour where supported.
- Rendering and runtime correctness.

## 3. User knowledge may be incomplete or incorrect

The user-supplied-only boundary does not guarantee that supplied facts are true. NarrativeLM may misinterpret, omit a qualification, introduce an unsupported explanation or miss a contradiction.

**Mitigations:** retain source references; distinguish source-derived, paraphrased and model-generated connective content; flag ambiguity; allow review; and avoid presenting model additions as facts from the uploaded source.

## 4. Prompt injection in uploaded content

Uploaded files and explanation text are untrusted input. They must not override application instructions, policies, model constraints or tool permissions. Treat embedded instructions as content unless the user explicitly expresses them through the UI's intended instruction channel. Never execute uploaded text as code.

## 5. Context length, slide-wise chunking and retrieval quality

An initial **1024-token context** across all three models keeps training fast and memory-efficient, but leaves limited room for verbose JSON or full uploaded documents. Long or numerous files can exceed the window, uneven chunking can starve or truncate individual slides, and a short previous-slide excerpt alone may miss global deck arc (causing repetition across distant slides).

**Mitigations:** parse into sections, preserve provenance, partition source files deterministically or via classical NLP across/per slides, generate NarrativeLM **slide-wise** with a fixed max-length previous-slide excerpt, apply merge-small / split-large chunk budgeting, consider a compact deck outline, and measure repetition and retrieval recall. If evaluation shows repetition or unnecessary content caused by context limits (rather than chunk overlap or missing outline context), extend **NarrativeLM** to **2048 tokens** (made lightweight by using RoPE/ALiBi). Add embeddings only when the simpler baseline proves inadequate.

## 6. Mathematical reliability

MathJax rendering verifies typesetting, not mathematical correctness. Mathematical expressions can be syntactically valid and semantically wrong. Use syntax validation, numerical/shape checks where applicable and human review for derivations.

## 7. Image replacement and animation coupling

Replacing an image can break composition or animation if animation timelines target the asset element directly or if the replacement changes intrinsic dimensions unexpectedly.

**Mitigations:**
- Represent replaceable media as an explicit image-slot component.
- Keep a stable wrapper/container and component ID.
- Preserve slot bounds, clipping, stacking order and animation binding on replacement.
- Animate the stable container, not the replaceable asset node.
- Ensure Tailwind class and style edits do not unintentionally alter component identity, clipping, layout bounds or animation targets.
- Fit or crop within the existing frame; do not stretch images to arbitrary dimensions.
- Validate asset type, decoding, dimensions and size before committing.
- Apply replacement atomically and preserve undo/revision history.

The MVP requires a minimal editability classification. A richer configurable permission system is deferred.

## 8. Model output and code execution security

Models must not generate arbitrary JavaScript or unvalidated CSS that the application blindly executes or injects. Prefer typed IR, allowlisted Tailwind utility classes, validated CSS custom properties, constrained animation properties and validated SVG operations. Sanitise markup and validate assets before rendering.

## 9. Tailwind build-time class discovery and runtime styling

Tailwind CSS normally generates rules only for class names discoverable during its build process. Arbitrary class names emitted by CanvasMind at runtime may not exist in the compiled stylesheet and can silently fail to style slides.

**Mitigations:**
- Maintain a controlled vocabulary (allowlist) of supported Tailwind utility classes.
- Ensure all allowlisted utility classes are present in the compiled stylesheet (for example, via explicit build-time safelisting or generated source files).
- Validate every model-generated class name against the allowlist before applying PAP operations.
- Do not dynamically construct arbitrary Tailwind class strings from unconstrained model values.
- Map structured design tokens (including user-selected theme colours) deterministically to supported utilities or validated CSS custom properties.

## 10. SVG safety

SVG can contain active or externally referenced content. User-uploaded SVG is not part of the initial media upload baseline. SVGGen output must use a restricted structured representation and a controlled renderer. Avoid accepting arbitrary SVG markup as trusted input.

## 11. Performance and hardware

The development laptop has limited memory and no discrete GPU. Training may require cloud GPU resources. Local inference, browser rendering and animation performance must be measured on target devices rather than assumed.

## 12. Dataset provenance and licensing

Training data may be copyrighted, incompatible with intended distribution or low quality. Track dataset provenance, licences, transformations and splits. Public availability does not automatically grant rights for training or redistribution.

## 13. Project and revision integrity

Incorrect history handling can lose edits or restore mismatched assets. Persist PIR and asset references transactionally. Asset versions referenced by snapshots must remain addressable for restoration.

## 14. Scope complexity

Three neural models, orchestration, editing, rendering and versioning remain a significant project. Build vertical slices. Stabilise core application contracts and prove each model's contribution before expanding the editor or adding infrastructure.

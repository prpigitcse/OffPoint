# 04 — Limitations and Risks

**Specification release:** 0.1.1  
**Updated:** 22 December 2026  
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

## 5. Context length, deck planning and source partitioning

An initial **1024-token context** across all three models keeps training fast and memory-efficient, but leaves limited room for verbose JSON or full uploaded documents. Long or numerous files can exceed the window, uneven chunking can starve or truncate individual slides, and a short previous-slide excerpt alone cannot guarantee presentation-wide coherence or prevent repetition across distant slides.

**Mitigations:**
- Use a lightweight **two-stage NarrativeLM workflow** (same specialised model): Stage A produces a compact, validated **deck plan** before Stage B generates each slide individually.
- Include the compact **deck outline** in every Stage B slide-generation request alongside the assigned source chunk and a fixed max-length previous-slide excerpt.
- Partition source files deterministically or via classical NLP without assuming source-section count equals `slide_count`; apply merge-small / split-large rules, preserve provenance, avoid unnecessary chunk overlap and handle insufficient or excessive source material explicitly without silently omitting important content or inventing unsupported facts.
- Measure cross-slide repetition, narrative progression and retrieval recall. If evaluation shows repetition or unnecessary content caused by context limits (rather than chunk overlap or a weak deck plan), extending **NarrativeLM** to **2048 tokens** remains a conditional option. (Using RoPE or ALiBi does not imply automatic context extension; any jump to 2048 requires validation and continued training.)
- Add embeddings only when the simpler baseline proves inadequate.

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

## 9. Tailwind build-time compilation and runtime styling

Tailwind CSS normally generates rules only for class names discoverable during its build process. Runtime-generated class names emitted by CanvasMind may not exist in the compiled stylesheet and can silently fail to style slides.

**Mitigations:**
- Keep neural generation (CanvasMind), deterministic validation/compilation tooling, and rendering cleanly separated.
- Maintain a controlled vocabulary (allowlist) of supported Tailwind utility classes owned by the application.
- Have deterministic tooling validate class names and design-token references, prepare stylesheet inputs (using a generated manifest, generated source files, controlled build input or another deterministic method — without tying the architecture to one Tailwind v4-specific safelisting mechanism), invoke compilation and verify the resulting CSS artifact before the renderer consumes it.
- Do not dynamically construct arbitrary Tailwind class strings from unconstrained model values.
- Map structured design tokens (including user-selected theme colours) deterministically to supported utilities or validated CSS custom properties.

## 10. SVG safety

SVG can contain active or externally referenced content. User-uploaded SVG is not part of the initial media upload baseline. SVGGen output must use a restricted structured representation and a controlled renderer. Avoid accepting arbitrary SVG markup as trusted input.

## 11. Performance, precision and hardware compatibility

The development laptop has limited memory and no discrete GPU. Training may require cloud GPU resources, and not every GPU supports the same precision modes or FlashAttention implementation (for example, older GPUs such as NVIDIA T4 lack native BF16 tensor cores and certain FlashAttention kernels).

**Mitigations:**
- Treat BF16 autocasting (with FP32 model parameters and optimizer updates) as an initial recommendation subject to empirical checks, falling back to FP16 autocast with gradient scaling when suitable BF16 support is unavailable.
- Treat 8-bit AdamW (`bitsandbytes`) as an experimentally evaluated optimizer option rather than an unconditional requirement.
- Use **PyTorch SDPA** as the portable attention interface; detect GPU compute capability, enable FlashAttention only when supported and fall back to compatible SDPA backends on older GPUs such as T4.
- Measure actual backend availability, memory use, throughput, numerical stability and local inference/rendering performance on target hardware rather than assuming them.

## 12. Dataset provenance and licensing

Training data may be copyrighted, incompatible with intended distribution or low quality. Track dataset provenance, licences, transformations and splits. Public availability does not automatically grant rights for training or redistribution.

## 13. Project and revision integrity

Incorrect history handling can lose edits or restore mismatched assets. Persist PIR and asset references transactionally. Asset versions referenced by snapshots must remain addressable for restoration.

## 14. Scope complexity

Three neural models, orchestration, editing, rendering and versioning remain a significant project. Build vertical slices. Stabilise core application contracts and prove each model's contribution before expanding the editor or adding infrastructure.

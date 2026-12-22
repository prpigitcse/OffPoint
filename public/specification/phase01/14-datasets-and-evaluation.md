# 14 — Datasets and Evaluation

**Specification release:** 0.1.1  
**Updated:** 22 December 2026  
**Status:** Proposed evaluation framework  
**Project:** OffPoint

## 1. Dataset strategy

Build separate datasets for each model. Examples must match the relevant model's own request/response contract rather than a shared universal schema.

Potential sources:
- Original authored examples.
- Publicly licensed structured data and documentation.
- Permissively licensed educational material.
- Synthetic examples generated from controlled templates and reviewed.
- Carefully curated transformations of user-provided material where rights and permissions allow.

Track source, licence, preprocessing, transformation, schema version and split membership for every dataset item where practical.

## 2. NarrativeLM evaluation

Measure:
- Topic and concept coverage.
- Narrative coherence and ordering.
- Correctness relative to supplied source material.
- Unsupported-claim rate.
- Summary and paraphrase fidelity.
- Stage A deck-plan quality (objective clarity, logical progression, concept dependency ordering, valid source allocations and `slide_count` alignment).
- Slide-level relevance, cross-slide repetition/redundancy rate and content fit.
- Sensitivity to per-slide source chunking, required deck outline and previous-slide excerpt length (diagnosing chunk overlap or deck-plan quality before considering extending NarrativeLM context from 1024 to 2048 tokens).
- Mathematical source validity.
- Speaker-note usefulness.
- Schema compliance and provenance coverage.

Evaluate against human-authored and deterministic-template baselines where possible.

## 3. CanvasMind evaluation

Measure:
- Layout and component-schema validity.
- Tailwind utility-class allowlist validity and deterministic stylesheet-compilation completeness (zero silently dropped classes in the compiled CSS artifact).
- Design-token usage and unnecessary custom CSS rate.
- Responsive breakpoint behaviour.
- Overlap, clipping and overflow.
- Text/content fit.
- Visual hierarchy and cross-slide styling consistency.
- Alignment, spacing and balance.
- Asset-slot classification correctness.
- Compliance with protected component boundaries.
- Animation validity and stable target references after style edits.
- Targeted edit locality (unrequested components and classes remain unchanged).
- Browser render success and measured runtime performance.

## 4. SVGGen evaluation

Measure:
- Vector IR schema validity.
- Render success through the supported SVG.js adapter.
- Diagram topology and connector correctness.
- Label accuracy and legibility.
- Visual similarity to intended structure.
- Editability and stable element references.
- Bounds, clipping and overflow.
- Correctness of targeted modifications.
- Independence of vector IR from per-element Tailwind utility classes (container styling evaluated at slide-composition level).

## 5. Editing and image-slot evaluation

The editing system needs its own acceptance tests:
- A replace operation is accepted only for a replaceable image slot.
- Replacement is rejected for AI-managed structured visuals and protected components.
- Slot/component ID remains unchanged.
- Frame, bounds, fit mode, clipping and stacking order remain unchanged.
- Animation references remain unchanged and continue to target the stable wrapper/container.
- New images decode and render correctly within the slot.
- Invalid or oversized assets are rejected safely.
- Undo and revision restore the previous asset reference/version.
- Prompt-based visual edits update only intended targets unless a broader change was requested.
- Tailwind style edits on a slot or surrounding container preserve component identity, frame bounds, clipping, stacking order and stable animation targets.

## 6. End-to-end evaluation

Evaluate:
- Time to first usable presentation.
- Generation completion rate.
- Number of repair iterations.
- Source fidelity and unsupported-claim rate.
- Visual quality and coherence across slides.
- User edit effort.
- Prompt-edit success and edit locality.
- Asset upload and replacement success.
- Rendering performance and reliability.
- Project save, recovery and revision restoration.

## 7. Baselines and ablations

Compare against:
- Deterministic templates.
- Rule-based content/layout generation.
- Larger general-purpose models as evaluation references where permitted.
- Ablations with and without classical NLP preprocessing.
- Two-stage NarrativeLM context ablations (Stage B with previous-slide excerpt only vs required compact deck outline + excerpt; 1024 vs conditional 2048 context).
- Attention backend and precision checks (PyTorch SDPA backend availability, FlashAttention vs fallback compatibility including T4, BF16 autocast vs FP16 autocast + GradScaler, and 8-bit AdamW vs standard FP32 AdamW).
- Parameter-scaling comparisons on identical contracts and evaluation suites (100–200M baseline vs gradual scaling toward ~300M for NarrativeLM and SVGGen).
- Shared versus specialised tokenizer experiments.
- Model-only versus model-plus-validator pipelines.
- Controlled Tailwind utility allowlist plus design-token mapping versus raw/custom CSS generation.

Ablations should isolate the contribution of each subsystem rather than compare only whole-system outputs.

## 8. Human evaluation

Use a consistent rubric and blind comparisons where practical. Score factual/source fidelity, narrative quality, visual quality, usability and editability separately. Do not collapse all dimensions into a single subjective score without retaining the individual results.

## 9. Evaluation gates

Before a model or capability is considered MVP-ready, define minimum thresholds for schema validity, task success, semantic quality, render correctness, latency and recovery behaviour. Thresholds are currently open and must be grounded in baseline measurements.

# 14 — Datasets and Evaluation

**Status:** Proposed evaluation framework
**Project:** OffPoint

## 1. Dataset strategy

Build separate datasets for each model. Dataset examples must match the model's own input and output schema.

Potential sources:
- Original authored examples.
- Publicly licensed structured data.
- Permissively licensed documentation and educational material.
- Synthetic examples generated under controlled templates and reviewed.
- Carefully curated transformations of user-provided material where rights permit.

Track provenance, licence, preprocessing and split membership.

## 2. NarrativeLM evaluation

Measure:
- Topic coverage.
- Narrative coherence.
- Content correctness against supplied sources.
- Unsupported-claim rate.
- Summary fidelity.
- Slide-level relevance.
- Mathematical notation validity.
- Schema compliance.
- Speaker-note usefulness.

## 3. CanvasMind evaluation

Measure:
- Layout validity.
- Overlap and clipping.
- Content fit.
- Visual hierarchy.
- Consistency.
- Responsive or viewport behaviour where supported.
- Scene validity.
- Animation validity.
- Edit locality.

## 4. SVGGen evaluation

Measure:
- Vector IR validity.
- Render success.
- Diagram topology correctness.
- Label and connector correctness.
- Visual similarity to intended structure.
- Editability.
- Bounds and overflow.
- Modification correctness.

## 5. End-to-end evaluation

Evaluate:
- Time to first usable presentation.
- Generation success rate.
- Number of repair iterations.
- User edit effort.
- Visual quality.
- Source fidelity.
- Runtime performance.
- Project recovery and revision restoration.

## 6. Baselines

Compare models against:
- Deterministic templates.
- Rule-based generation.
- Existing general-purpose models as evaluation references where available and permitted.
- Ablations with/without classical NLP preprocessing.
- Shared versus specialised tokenisation experiments.

## 7. Human evaluation

Use a consistent rubric and blind comparisons where possible. Separate factual fidelity, narrative quality, visual quality and usability rather than combining them into one subjective score.

# 04 — Limitations and Risks

**Status:** Draft risk register
**Project:** OffPoint

## 1. Small-model capability

Models around 100–200M parameters may struggle with long-range reasoning, complex instructions, robust mathematical derivation and high-quality visual composition.

Mitigations:
- Narrow task definitions.
- Small, explicit input contracts.
- Structured output grammars.
- Short and relevant context.
- Deterministic validation.
- Tool-based rendering and execution.
- Benchmark each capability independently.
- Increase model size only when experiments justify it.

No capability should be assumed from parameter count alone.

## 2. Schema compliance is not semantic correctness

A valid JSON response can still contain incorrect, incomplete or poor-quality content.

Validate separately:
- Structural/schema validity.
- Referential integrity.
- Semantic correctness.
- Visual quality.
- Source fidelity.
- Runtime/rendering correctness.

## 3. User knowledge may be incomplete or incorrect

Document-only mode preserves the supplied knowledge boundary; it does not guarantee that the supplied material is true.

NarrativeLM may:
- Misinterpret a passage.
- Omit an important qualification.
- Introduce an unsupported explanation.
- Fail to notice contradictions.

Mitigations:
- Retain source references.
- Mark source-derived versus connective/generated explanations.
- Flag ambiguous or insufficient input.
- Allow user review before final rendering.
- Avoid presenting unsupported claims as sourced facts.

## 4. Prompt injection in uploaded documents

Uploaded files are untrusted data. Text inside a file must not override system or application instructions.

Treat document content as knowledge to analyse, not executable instructions. Escape or isolate content when constructing model prompts.

## 5. Context length

A large number of long files may exceed a small model's context window.

Potential strategy:
- Parse into sections.
- Select relevant sections deterministically or using lightweight retrieval.
- Generate a content outline first.
- Supply slide-specific context in later calls.
- Preserve source IDs and locations.

Exact context limits must be measured for each model.

## 6. Mathematical correctness

LaTeX rendering proves only that an expression can be typeset, not that it is mathematically correct.

Possible later checks:
- Syntax validation.
- Dimensional or shape checks.
- Numerical substitution.
- Symbolic equivalence where tooling permits.
- Human review for derivations.

## 7. Visual execution and security

Models must not emit arbitrary executable JavaScript that is blindly run by the application.

Prefer typed IR and allowlisted renderer operations. Apply resource limits and sanitisation to HTML, SVG, CSS and scene configuration.

## 8. Performance and hardware

The development laptop has limited memory and no discrete GPU. Training will likely require cloud GPU resources. Local inference performance must be measured rather than assumed.

## 9. Dataset and licensing

Training data may contain copyrighted, incompatible or low-quality material. Track provenance and licence terms. Do not assume that an openly accessible document is automatically suitable for redistribution or model training.

## 10. Project complexity

Three models plus rendering engines, editing and version control are a substantial project. Build vertical slices and validate contracts early. Do not develop every subsystem in parallel before the IR and model interfaces stabilise.

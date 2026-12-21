# 13 — Training and Tokenisation Strategy

**Status:** Research plan; details open
**Project:** OffPoint

## 1. General approach

Train three specialised models independently. Each model may use a different tokenizer and training objective suited to its output domain.

The project should not assume that all three models need identical transformer architecture, vocabulary size or sequence length.

## 2. NarrativeLM

Research areas:
- Natural-language and structured-content tokenisation.
- Markdown and mathematical notation.
- Narrative planning and slide-level content generation.
- Source-grounded summarisation and transformation.
- Structured output compliance.

## 3. CanvasMind

Research areas:
- Component and layout vocabulary.
- Spatial and dimensional representations.
- Design constraints.
- Composition generation.
- Scene and animation configuration.

## 4. SVGGen

Research areas:
- Vector primitive vocabulary.
- Coordinate and path representation.
- Grouping and styling.
- Diagram structures.
- Vector IR generation and modification.

## 5. Tokeniser research

Evaluate:
- BPE, Unigram or other suitable subword approaches.
- Domain-specific tokens.
- Vocabulary size.
- Sequence length and fragmentation.
- Rare operation and coordinate representation.
- Structured output token efficiency.

Separate tokenisers are the baseline hypothesis, not a claim that they will necessarily outperform a shared tokenizer. Benchmark alternatives.

## 6. Training precision and infrastructure

Candidate experiments:
- BF16 where hardware supports it reliably.
- FP16 with gradient scaling where appropriate.
- FP32 optimiser states or accumulation where needed.
- Gradient clipping.
- Learning-rate schedules.
- Checkpointing and reproducibility.

Training is expected to use cloud GPU resources where local hardware is insufficient. Exact infrastructure and budget remain open.

## 7. Training discipline

- Version datasets and tokenisers.
- Save training configurations.
- Track seeds and software versions.
- Keep validation/test data separate.
- Record checkpoints and evaluation results.
- Avoid training on evaluation examples.
- Test inference on constrained hardware.

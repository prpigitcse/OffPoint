# 13 — Training and Tokenisation Strategy

**Specification release:** 0.1.1  
**Updated:** 21 December 2026  
**Status:** Research plan; experiments and details open  
**Project:** OffPoint

## 1. General approach

Train and evaluate three specialised models independently. Each model may use a different architecture, tokenizer, context length and training objective suited to its output domain.

Do not assume that all models need identical transformer architecture, vocabulary size, sequence length or training data format. Likewise, do not assume separate tokenizers are automatically superior; compare alternatives empirically.

## 2. NarrativeLM research areas

- Natural-language tokenisation.
- Markdown structure and mathematical notation.
- Source-grounded summarisation and transformation.
- Slide-wise narrative generation from per-slide partitioned source chunks and a fixed max-length previous-slide excerpt.
- Speaker-note generation.
- Structured output compliance.
- Provenance-aware content generation.
- Distinguishing source-derived content from connective explanation.

## 3. CanvasMind research areas

- Component and layout vocabulary.
- Spatial and dimensional representations.
- Tailwind CSS utility-class selection from a controlled allowlist (flexbox, grid, spacing, sizing, positioning, typography, colours, borders, shadows, radius and responsive variants).
- Design-token referencing and consistent styling across slides.
- Preferring approved Tailwind utilities and design tokens over custom CSS requests.
- Design constraints and visual hierarchy.
- Image-slot and component-role selection.
- Supported animation specifications and stable target references.
- Targeted Tailwind class, token and layout modification during prompt-based editing.

The MVP target is HTML, Tailwind CSS (with controlled utility allowlist and design tokens), scoped custom CSS where needed, SVG.js, GSAP and MathJax. PixiJS scene-generation tasks are deferred; Three.js is dropped from the current direction. Neither engine is part of the initial training objective.

## 4. SVGGen research areas

- Vector primitive vocabulary.
- Coordinate, geometry and path representation.
- Grouping, labels, connectors and styling.
- Common diagram structures.
- Vector IR generation and targeted modification (kept independent of Tailwind utility classes per vector element).
- Structural validity and renderer compatibility.

## 5. Tokenizer experiments

Evaluate:
- BPE, Unigram or other suitable subword approaches.
- Domain-specific tokens and operation vocabulary (including Tailwind utility classes and design-token identifiers for CanvasMind).
- Vocabulary size.
- Sequence length and fragmentation rate.
- Rare operation, coordinate and numeric representation.
- Structured-output token efficiency.
- Round-trip fidelity for identifiers, schema keys and mathematical notation.

Separate tokenizers are the baseline hypothesis for experimentation, not a proven requirement. Compare separate and shared-tokenizer alternatives where the comparison is meaningful, while retaining separate model contracts regardless.

## 6. Training precision, context and infrastructure

Initial training baseline across all three models:
- **Mixed precision:** BF16 via `autocast` with **FP32 master weights** (avoid pure BF16 weights without master weights, as BF16's 7-bit mantissa can underflow small weight updates). Use native BF16 on Ampere-or-newer GPUs (for example, RTX 30/40 series, A10G, L4, A100); fall back to FP16 with gradient scaling on older GPUs such as T4 where native BF16 is unavailable.
- **Optimizer:** **8-bit AdamW (`bitsandbytes`)** to cut optimizer-state memory (~2 bytes/param vs ~8 bytes/param for standard FP32 AdamW).
- **Context length:** **1024 tokens** initial baseline across NarrativeLM, CanvasMind and SVGGen.
- **Positional encoding & attention:** Prefer **RoPE** (or ALiBi) instead of learned absolute positional embeddings so context extension does not require retraining from scratch, paired with FlashAttention / PyTorch `SDPA`.
- **Conditional context scaling:** NarrativeLM may be extended to **2048 tokens** later if evaluation shows repetition or unnecessary/redundant generation caused by context limits (after checking for chunk overlap or missing deck-outline context first).

Supporting training techniques:
- Gradient clipping.
- Learning-rate schedules.
- Checkpointing and deterministic experiment configuration.
- Gradient accumulation and memory-aware batch sizing.

Cloud GPU resources may be required where local hardware is insufficient. Compute provider, budget and training schedule remain open.

## 7. Training discipline

- Version datasets, tokenizers, schemas and training configurations.
- Track random seeds and software versions.
- Keep training, validation and test data separate.
- Avoid leakage from evaluation examples.
- Record checkpoints and evaluation metrics.
- Evaluate inference on constrained hardware.
- Preserve examples of failure and regression.
- Do not promote a model solely because training loss decreases.

## 8. Model-size decisions

The approximate **100–200M parameter range** is the initial starting baseline for all three models. The current scaling plan allows gradually increasing **SVGGen** and **NarrativeLM** up toward **~300M parameters**, but *only* after empirical performance checks on identical contracts and evaluation suites indicate capacity (rather than data quality, tokenizer, schema/contract or constrained decoding) is the bottleneck.

Choose parameter count based on task quality, inference footprint, latency, training cost and reliability. Keep contracts identical across sizes for clean apples-to-apples comparisons.

## 9. Training data and privacy

Use appropriately licensed and traceable data. User documents supplied to the application should not automatically become training data. Any future use of user material for training requires a separate, explicit data policy and permission model.

# 13 — Training and Tokenisation Strategy

**Specification release:** 0.1.1  
**Updated:** 22 December 2026  
**Status:** Research plan; experiments and details open  
**Project:** OffPoint

## 1. General approach

Train and evaluate three specialised models independently. Each model may use a different architecture, tokenizer, context length and training objective suited to its output domain.

Do not assume that all models need identical transformer architecture, vocabulary size, sequence length or training data format. Likewise, do not assume separate tokenizers are automatically superior; compare alternatives empirically.

## 2. NarrativeLM research areas

- Natural-language tokenisation.
- Markdown structure and mathematical notation.
- Source-grounded summarisation and transformation.
- Two-stage narrative generation: Stage A compact deck planning, followed by Stage B slide-wise content generation with the required compact deck outline, assigned source chunk and fixed max-length previous-slide excerpt.
- Speaker-note generation.
- Structured output compliance.
- Provenance-aware content generation.
- Distinguishing source-derived content from connective explanation.

## 3. CanvasMind research areas

- Component and layout vocabulary.
- Spatial and dimensional representations.
- Tailwind CSS utility-class selection from an application-owned controlled vocabulary (flexbox, grid, spacing, sizing, positioning, typography, colours, borders, shadows, radius and responsive variants).
- Design-token referencing and consistent styling across slides (without generating build configuration or redefining the application token schema).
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

## 6. Training precision, attention, context and infrastructure

Initial training recommendations (subject to empirical testing and not mandatory on every hardware environment):
- **Parameter storage & mixed precision:**
  - Keep **model parameters and optimizer updates in FP32**.
  - Use **BF16 autocast** for supported operations on compatible hardware (for example, Ampere-or-newer GPUs such as RTX 30/40 series, A10G, L4 or A100). A separate FP32 master-weight copy is not universally required when model parameters are already maintained in FP32.
  - Because BF16 has reduced mantissa precision compared to FP32, small parameter updates computed directly in BF16 can be rounded away; this is a mantissa-precision rounding limitation rather than an FP32-like exponent underflow issue.
  - Use **FP16 autocast with gradient scaling** when suitable BF16 support is unavailable (for example, older GPUs such as NVIDIA T4).
  - Validate numerical stability, convergence and final model quality empirically for each model.
- **Optimizer option:** **8-bit AdamW (`bitsandbytes`)** is an experimentally evaluated optimizer option for reducing optimizer-state memory, not an unconditional requirement. Compare against standard FP32 AdamW where memory permits.
- **Attention backend selection (hardware-aware):**
  - Use **PyTorch SDPA** as the initial attention interface and portable baseline behind a configurable abstraction so the same architecture can be evaluated across different GPUs.
  - Detect the available GPU and compute capability at runtime and select compatible backends.
  - Enable FlashAttention only when supported by both the hardware and software environment; fall back to compatible PyTorch SDPA implementations when unavailable.
  - Support older GPU environments, including **NVIDIA T4**, through compatible backends rather than hardcoding a single attention kernel.
  - Measure actual backend availability, memory use, throughput and numerical behaviour on target environments.
- **Context length:** **1024 tokens** initial experimental baseline across NarrativeLM, CanvasMind and SVGGen.
- **Positional encoding:** Prefer **RoPE** (or ALiBi) instead of learned absolute positional embeddings as a forward-compatible choice, while noting this does **not** imply automatic context extension without dedicated training and validation.
- **Conditional context scaling:** Extending **NarrativeLM** to **2048 tokens** remains conditional on evaluation showing repetition or unnecessary/redundant generation caused by context limits (after ruling out chunk overlap or deck-plan quality issues).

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

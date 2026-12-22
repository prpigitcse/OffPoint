# OffPoint — Phase 02: Engineering and Research Execution

**Objective:** Turn the approved Phase 01 architecture (currently `Provisionally reviewed`, pending formal freeze) into a working, testable presentation-generation system, while developing and evaluating the three specialised neural models.

> **Important framing:** Steps 1–12 below are **logical workstreams**, not a strict chronological sequence. Follow the **Phase 02 development sequence** at the end of this document as the actual execution strategy. Milestones are **capability gates** that may overlap rather than strictly sequential phases.

---

## Step 1 — Phase 02 planning and development foundation

- [ ] Confirm formal Phase 01 approval and freeze (record approved architecture baseline and version).
- [ ] Record MVP scope boundaries and outstanding architecture decisions (including resolving or formally deferring local-first vs server-backed storage).
- [ ] Define Phase 02 objectives, milestones, measurable per-model metrics and acceptance criteria/evaluation gates.
- [ ] Establish the repository's development structure.
- [ ] Define Python environments, dependencies and reproducible development configurations.
- [ ] Establish experiment tracking, logging and checkpoint conventions.
- [ ] Define application, model, tokenizer, PIR and PAP versioning.
- [ ] Set up unit testing, integration testing and continuous integration.

**Output:** Frozen Phase 01 baseline and Phase 02 development foundation.

## Step 2 — Executable application contracts

> **Entry gate:** Confirm formal Phase 01 approval/freeze and resolve any Phase 01 decisions that affect executable contracts before finalising PIR, PAP and model schemas.

- [ ] Enforce independent request/response contracts, tokenizers, serialization and decoding rules for each model (**no universal neural-model request envelope**).
- [ ] Keep PIR as application-level state, never as a shared neural-model input format.
- [ ] Define model-adapter responsibilities (serialization, tokenization, inference, decoding and validation).
- [ ] Enforce that every model output is treated as an untrusted proposal until validated by deterministic application logic.
- [ ] Define the initial PIR schema and PIR/PAP version compatibility rules.
- [ ] Define explicit UI-constraint precedence (slide count, audience, style, content depth, colours, animation level) over model inference.
- [ ] Define content block and component types.
- [ ] Define asset and provenance representations.
- [ ] Define Tailwind styling and application-owned design-token representations.
- [ ] Define image-slot and component-editability policies.
- [ ] Define model-specific request and response schemas.
- [ ] Define PAP operations and validation rules.
- [ ] Define task graph and orchestration metadata.
- [ ] Build schema validators and test fixtures.

**Output:** Versioned, executable contracts for the application and three models.

## Step 3 — Knowledge ingestion and classical NLP

- [ ] Implement Markdown parser.
- [ ] Implement plain-text parser.
- [ ] Preserve heading hierarchy, paragraphs, lists, tables, code and LaTeX.
- [ ] Preserve source document IDs, filenames, section paths and line references.
- [ ] Implement document segmentation and indexing.
- [ ] Implement keyword extraction and structural analysis.
- [ ] Implement deterministic source partitioning and chunk budgeting.
- [ ] Implement merge-small and split-large strategies.
- [ ] Implement source-section allocation with provenance preservation for every Stage B request against the requested slide count.
- [ ] Build deterministic bounded source-overview construction for NarrativeLM Stage A using Markdown structure, headings, keywords and selected representative sentences (no separate neural summarisation model).
- [ ] Enforce MVP `.md`/`.txt` knowledge-input boundaries independently of presentation media uploads.
- [ ] Implement input validation, duplicate detection and upload security.

**Output:** Knowledge ingestion and source-context preparation pipeline.

## Step 4 — Dataset curation and synthetic data generation

- [ ] Define individual datasets for NarrativeLM, CanvasMind and SVGGen.
- [ ] Identify appropriately licensed public datasets and source material.
- [ ] Create original hand-authored examples.
- [ ] Build deterministic synthetic data generators.
- [ ] Generate examples matching each model's independent contract.
- [ ] Create positive, negative and edge-case examples.
- [ ] Separate synthetic training data from held-out real-document validation and test datasets (especially for NarrativeLM).
- [ ] Split datasets by source/provenance and implement deduplication and leakage checks.
- [ ] Review synthetic data quality and structural validity.
- [ ] Track dataset provenance and licences.
- [ ] Establish dataset versioning.

**Output:** Initial model-specific datasets and reproducible dataset-generation pipelines.

## Step 5 — Tokenizer research and development

- [ ] Define tokenizer requirements independently for each model.
- [ ] Evaluate BPE and Unigram approaches.
- [ ] Investigate domain-specific tokens.
- [ ] Develop NarrativeLM tokenizer for language, Markdown and mathematical notation.
- [ ] Develop CanvasMind tokenizer for layouts, component vocabulary, Tailwind utilities and design tokens.
- [ ] Develop SVGGen tokenizer for vector primitives, coordinates, geometry and structured operations.
- [ ] Benchmark vocabulary size and token fragmentation.
- [ ] Test encode/decode round trips, schema-key/identifier integrity and structured-output fidelity.
- [ ] Define tokenizer and model-checkpoint compatibility rules.
- [ ] Finalise initial tokenizer configurations.
- [ ] Version and document tokenizer artefacts.

**Output:** Three model-specific tokenizer baselines.

## Step 6 — Model architecture and baseline experiments

### Initial model configuration baseline

| Setting | Initial decision |
| --- | --- |
| Parameter count | Approximately 100–200M per model |
| Context length | 1,024 tokens initially |
| Position encoding | Prefer RoPE or ALiBi |
| Model parameters | FP32 storage |
| Mixed precision | BF16 autocast where supported |
| Older GPU fallback | FP16 autocast with gradient scaling |
| Attention | Hardware-aware PyTorch SDPA |
| FlashAttention | Only where supported, with fallback |
| 2,048-token context | Conditional experiment, initially for NarrativeLM if evidence justifies it |

> Exploring ~300M parameters applies only to NarrativeLM or SVGGen if evaluation shows model capacity is the bottleneck — it is **not** an automatic next step.

- [ ] Select candidate architecture families for each model.
- [ ] Establish the 1,024-token baseline context, RoPE/ALiBi experiments, sequence format and decoding strategy.
- [ ] Implement model architecture prototypes in PyTorch.
- [ ] Establish parameter-count baselines in the 100–200M range.
- [ ] Implement model-specific input embeddings and output heads.
- [ ] Test forward passes, loss calculation and gradient propagation.
- [ ] Validate model outputs against their respective contracts.
- [ ] Establish deterministic baselines for all three model tasks for comparison.
- [ ] Benchmark CPU and available GPU inference.
- [ ] Select architectures based on initial evidence.

**Output:** Three runnable specialised model prototypes and deterministic baselines.

## Step 7 — Training infrastructure and experiments

- [ ] Implement independent training pipelines with data loaders, learning-rate schedules, gradient clipping, loss masking where applicable and run-configuration tracking.
- [ ] Implement checkpointing and reproducibility.
- [ ] Compare FP32 and mixed-precision training configurations (FP32 parameter storage with BF16 autocast vs FP16 autocast with gradient scaling).
- [ ] Compare standard AdamW and 8-bit AdamW (`bitsandbytes`) as an experimentally evaluated option.
- [ ] Implement hardware-aware PyTorch SDPA backend selection.
- [ ] Benchmark precision modes and attention backends (including FlashAttention where supported and fallbacks on older GPUs such as T4) on actual available hardware.
- [ ] Implement gradient accumulation and memory-aware batching.
- [ ] Track training loss, validation loss and task-specific metrics against acceptance thresholds.
- [ ] Implement checkpoint evaluation and regression testing.
- [ ] Keep larger model (~300M) and 2,048-token context experiments conditional on measured results.

**Output:** Reproducible training infrastructure and initial training reports.

## Step 8 — Deterministic presentation engine

Develop the application core independently of fully trained models.

- [ ] Resolve or formally defer local-first vs server-backed storage.
- [ ] Implement project management lifecycle (create, open, rename, duplicate, archive, delete, search, recently opened).
- [ ] Implement presentation state management, PIR persistence and schema validation.
- [ ] Implement user-facing application UI flows (upload knowledge, configure explicit constraints, generate, inspect, edit, save and reopen presentations).
- [ ] Implement PAP and the Action Engine.
- [ ] Implement and test reference validation, edit-policy enforcement, atomic commits, rollback, history events and structured error handling.
- [ ] Implement stable component IDs and references.
- [ ] Implement content and composition separation.
- [ ] Implement deterministic Tailwind utility validation against the application-approved vocabulary.
- [ ] Implement application-owned design-token mapping.
- [ ] Implement deterministic stylesheet-input preparation and Tailwind compilation.
- [ ] Implement compiled CSS artifact validation and associate it with the presentation build (renderer consumes only compiled, validated CSS).
- [ ] Implement HTML renderer.
- [ ] Integrate SVG.js.
- [ ] Integrate GSAP.
- [ ] Integrate MathJax.

**Output:** Working deterministic presentation engine and project workflow using mock or fixture-generated model outputs.

## Step 9 — Image handling and editing infrastructure

- [ ] Implement raster image upload validation (content signature, decoding, size and dimension limits).
- [ ] Support PNG, JPEG/JPG and WebP.
- [ ] Implement asset registration and versioning.
- [ ] Implement user-replaceable image slots, explicitly distinguishing them from SVGGen structured visuals (diagrams/flowcharts cannot be arbitrary image-replacement targets).
- [ ] Enforce explicit component editability policies and validate replaceability before asset mutation.
- [ ] Enforce image-replacement invariants — change only the asset reference while preserving:
  - component and wrapper identity
  - dimensions, layout bounds and aspect ratio
  - fit and crop behaviour (without stretching)
  - clipping, z-order and stacking order
  - timeline and animation bindings
- [ ] Execute image replacement atomically with undo/redo and revision restoration.
- [ ] Ensure GSAP animations target stable wrapper containers rather than replaceable image assets.
- [ ] Implement manual text editing.
- [ ] Implement undo and redo.
- [ ] Implement revision recording and exact asset-version restoration.

**Output:** Functional editing and media-management infrastructure.

## Step 10 — Model-specific generation implementation

Develop and evaluate the three models independently against deterministic baselines.

### 10.1 NarrativeLM

- [ ] Implement Stage A deck planning from the bounded deterministic source overview and applicable explicit UI constraints.
- [ ] Emit ordered slide plan, slide purposes, key concepts, source allocations/references and concept dependencies.
- [ ] Validate Stage A output (unique identifiers, ordered slides, required fields and valid source references).
- [ ] Generate required compact deck outlines from the validated Stage A plan.
- [ ] Implement Stage B slide-wise generation where every request includes:
  - target slide index and total slide count
  - the **required** compact deck outline from Stage A
  - allocated source chunks and provenance
  - applicable explicit UI constraints
  - a bounded previous-slide excerpt for supplementary local continuity
- [ ] Implement speaker notes and mathematical content.
- [ ] Validate source fidelity and cross-slide coherence.
- [ ] Evaluate repetition and context utilisation.
- [ ] Test conditional 2,048-token context extension only when evidence justifies it.

### 10.2 CanvasMind

- [ ] Implement layout and component composition generation.
- [ ] Implement visual hierarchy and responsive layout specifications.
- [ ] Enforce Tailwind boundaries:
  - select only from the application-approved Tailwind utility vocabulary
  - reference application-owned design tokens without defining or changing their schema
  - do not control Tailwind configuration or the compilation pipeline
  - allow scoped custom CSS only through an approved, validated mechanism when utilities are insufficient
- [ ] Implement structured composition output.
- [ ] Generate supported GSAP animation specifications.
- [ ] Respect image-slot and protected-component policies.
- [ ] Implement targeted prompt-based visual modifications.
- [ ] Validate utility classes and renderer constraints.
- [ ] Evaluate visual quality and editing locality.

### 10.3 SVGGen

- [ ] Define vector IR vocabulary and grammar.
- [ ] Implement vector primitive generation.
- [ ] Generate shapes, paths, connectors and labels.
- [ ] Implement diagrams and flowcharts.
- [ ] Implement technical illustrations and simple infographics.
- [ ] Implement targeted vector modifications.
- [ ] Validate and test geometry, topology, references and bounds constraints.
- [ ] Integrate SVG.js rendering.
- [ ] Evaluate topology, visual quality and editability.

**Output:** Three independently trained and evaluated model baselines.

## Step 11 — Orchestration and model integration

- [ ] Implement deterministic task decomposition.
- [ ] Implement task dependency management.
- [ ] Implement model capability registry and routing.
- [ ] Integrate individual model adapters.
- [ ] Connect NarrativeLM Stage A and Stage B.
- [ ] Connect CanvasMind to the validated presentation state.
- [ ] Connect SVGGen through conditional vector-generation tasks.
- [ ] Ensure model outputs cannot directly mutate canonical presentation state.
- [ ] Convert model-specific outputs into PAP operations and validate every proposed operation through the deterministic Action Engine.
- [ ] Support parallel tasks wherever dependencies permit.
- [ ] Implement targeted prompt-based editing.
- [ ] Implement retries, timeouts and structured error handling.

**Output:** Integrated three-model presentation-generation pipeline.

## Step 12 — End-to-end MVP validation and release preparation

- [ ] Validate complete user workflow end to end (upload knowledge → configure constraints → generate → inspect → edit → save → reopen) with real Markdown/TXT documents.
- [ ] Verify explicit UI constraints take precedence over model inference.
- [ ] Validate source traceability and factual fidelity.
- [ ] Evaluate deck coherence and slide progression.
- [ ] Evaluate visual quality and layout consistency.
- [ ] Test Tailwind stylesheet compilation completeness.
- [ ] Test SVGGen diagrams and vector modifications.
- [ ] Test GSAP animation stability.
- [ ] Test manual text editing.
- [ ] Test image replacement and protected-component behaviour.
- [ ] Test prompt-based editing.
- [ ] Test undo, revision restoration and asset version recovery.
- [ ] Benchmark inference latency, memory and rendering performance.
- [ ] Run security tests covering prompt-injection resistance, malformed files, untrusted model outputs and asset validation.
- [ ] Conduct user evaluation and collect failure cases.
- [ ] Record measurable model, rendering and editing evaluation results against acceptance thresholds.
- [ ] Refine models and deterministic components based on results.
- [ ] Finalise source-code, dataset and model-weight licensing, release decisions, evaluation reports and known-limitations documentation.

**Output:** Demonstrable OffPoint MVP with documented evaluation results.

---

## Phase 02 milestone capability gates

Milestones represent capability gates and may overlap depending on the execution order below.

- [ ] **1. Foundation established** — Steps 1–3 complete. Phase 01 frozen, executable schemas, dev environment and ingestion pipeline.
- [ ] **2. Deterministic engine working** — Steps 8–9 complete. Project lifecycle, presentation rendering, state management and editing work with mock outputs.
- [ ] **3. Research foundation ready** — Steps 4–7 complete. Datasets, tokenizers, model prototypes and training infrastructure.
- [ ] **4. Specialised models working** — Step 10 complete. Independent evidence of capability for NarrativeLM, CanvasMind and SVGGen against deterministic baselines.
- [ ] **5. Models integrated** — Step 11 complete. Deterministic orchestration and validated model collaboration.
- [ ] **6. MVP demonstrated** — Step 12 complete. End-to-end upload-to-reopen workflow, editing, persistence, security and evaluation.

---

## Phase 02 development sequence (recommended practical order)

1. **Phase 01 approval and Step 1:** Freeze the architecture baseline, define Phase 02 acceptance criteria, repository structure and experiment conventions.
2. **Step 2 — Executable contracts:** Define PIR, PAP, model-specific contracts, validation and fixtures.
3. **Steps 3, 8 and 9 — Parallel foundation work:** Build ingestion and source preparation alongside the deterministic engine, renderer, project lifecycle, UI flows and editing infrastructure using mock outputs.
4. **Steps 4–7 — One-model research loop:** Curate data (separating synthetic training data from real evaluation documents), develop its tokenizer, establish its architecture and train/evaluate its baseline.
5. **Step 10 — Model-specific generation:** Integrate the model into its generation workflow and evaluate it against deterministic baselines.
6. **Repeat the research loop for the remaining models:** Build independent evidence for all three models rather than training all three simultaneously without a proven workflow. (Start with **CanvasMind** or **SVGGen** depending on which deterministic renderer slice is ready first — SVGGen offers tangible geometry checks, while CanvasMind exercises more of the layout and Tailwind styling infrastructure.)
7. **Step 11 — Orchestration:** Connect the specialised models using deterministic task routing, adapters and validated PAP execution.
8. **Step 12 — End-to-end validation:** Test the complete product with real documents, editing, persistence, security and performance evaluation.

> **Core guiding principle:** OffPoint should become a reliable presentation system first, with specialised models progressively replacing deterministic baselines — not a collection of trained models waiting for an application to be built.

The ultimate Phase 02 success criterion is straightforward: **a user uploads knowledge, describes the presentation, OffPoint generates it using the three specialised models, and the user can edit and maintain that presentation reliably.**

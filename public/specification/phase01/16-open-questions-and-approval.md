# 16 — Open Questions and Phase 01 Approval

**Status:** Review checklist
**Project:** OffPoint

This file records decisions that should be resolved before Phase 01 is considered complete. The list is not an instruction to decide everything immediately; some implementation details can remain explicitly open.

## A. Product and UI

- [ ] Confirm exact presentation input fields.
- [ ] Decide whether slide count is exact or a target.
- [ ] Decide whether users can select multiple design preferences.
- [ ] Define default values.
- [ ] Define how conflicts between UI constraints and free text are resolved.

## B. User knowledge

- [x] MVP knowledge sources are user supplied only.
- [x] Initial file formats are `.md` and `.txt`.
- [x] External search is deferred.
- [ ] Define file-size and file-count limits.
- [ ] Define behaviour when a document is too large for the model context.
- [ ] Decide whether code blocks and tables should be passed intact or transformed into typed content units.
- [ ] Define source provenance format.

## C. Model architecture

- [x] Three specialised models.
- [x] Different input and output contracts for each model.
- [x] No universal neural-model envelope.
- [x] Model-specific adapters.
- [ ] Finalise each model's task vocabulary.
- [ ] Finalise input/output schemas.
- [ ] Decide architecture family and context length for each model.
- [ ] Establish parameter-count experiment plan.
- [ ] Decide tokenizer algorithm and vocabulary size through benchmarks.

## D. Presentation IR

- [ ] Approve top-level PIR structure.
- [ ] Approve content block types.
- [ ] Approve layout and composition representation.
- [ ] Approve asset references and versioning.
- [ ] Approve source provenance representation.
- [ ] Approve math representation.
- [ ] Define schema migration rules.

## E. Orchestration and execution

- [ ] Approve task graph structure.
- [ ] Approve model routing registry.
- [ ] Define retries and timeouts.
- [ ] Finalise Presentation Action Protocol.
- [ ] Define transaction and rollback behaviour.
- [ ] Define security allowlists for renderer operations.

## F. Rendering and editing

- [ ] Confirm mandatory rendering dependencies.
- [ ] Define slide navigation and playback behaviour.
- [ ] Define text editing controls.
- [ ] Define prompt-based edit scope.
- [ ] Define supported animation subset.
- [ ] Define local versus server rendering requirements.

## G. Storage

- [ ] Decide local-first versus server-backed MVP.
- [ ] Choose metadata and asset storage.
- [ ] Define snapshot and history policy.
- [ ] Define backup and recovery.
- [ ] Define project deletion and archive semantics.

## H. Training and evaluation

- [ ] Define first baseline dataset for each model.
- [ ] Define dataset licence policy.
- [ ] Define tokenizer benchmark.
- [ ] Define minimum evaluation gates.
- [ ] Define cloud GPU budget and experiment schedule.
- [ ] Define local inference targets.

## Phase 01 completion criteria

Phase 01 can be approved when:
1. MVP scope and exclusions are unambiguous.
2. Responsibilities of all three models are bounded.
3. Model-specific contracts are sufficiently defined to create datasets.
4. PIR and PAP are specified sufficiently to implement the application core.
5. Input and knowledge ingestion behaviour is defined.
6. Rendering, editing and storage boundaries are clear.
7. Training and evaluation plans are actionable.
8. Major risks and open decisions are recorded with owners or next steps.

**Approval status:** Pending user review.

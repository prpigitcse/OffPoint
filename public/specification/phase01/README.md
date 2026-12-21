# OffPoint — Phase 01 Architecture & Specification Review

**Status:** Draft for review — not approved or frozen  
**Project:** OffPoint — Specialised Neural Presentation Generation System  
**Version:** 0.1  
**Date:** 21 December 2026

## Purpose

Phase 01 defines the product boundary, system architecture, model responsibilities, data contracts, execution model, persistence strategy, training approach and evaluation plan before implementation and model training begin.

This package is a review baseline. Decisions discussed so far are recorded, but proposed details and unresolved questions remain open until explicitly approved.

## Document index

| File | Purpose |
|---|---|
| [01-project-scope.md](01-project-scope.md) | Goals, non-goals and product principles |
| [02-supported.md](02-supported.md) | MVP-supported capabilities and formats |
| [03-deferred.md](03-deferred.md) | Features intentionally postponed |
| [04-limitations-risks.md](04-limitations-risks.md) | Technical limits, risks and assumptions |
| [05-system-architecture.md](05-system-architecture.md) | System layers and component relationships |
| [06-model-specifications.md](06-model-specifications.md) | NarrativeLM, CanvasMind and SVGGen responsibilities |
| [07-model-contracts.md](07-model-contracts.md) | Separate model-specific inputs and outputs |
| [08-input-and-classical-nlp.md](08-input-and-classical-nlp.md) | UI constraints, document ingestion and classical NLP |
| [09-presentation-ir.md](09-presentation-ir.md) | Canonical presentation representation |
| [10-orchestration-and-actions.md](10-orchestration-and-actions.md) | Task decomposition, routing, PAP and execution |
| [11-rendering-and-editing.md](11-rendering-and-editing.md) | HTML rendering, editing and interaction |
| [12-project-storage-and-versioning.md](12-project-storage-and-versioning.md) | Projects, persistence, snapshots and history |
| [13-training-and-tokenisation.md](13-training-and-tokenisation.md) | Model training and tokenizer research |
| [14-datasets-and-evaluation.md](14-datasets-and-evaluation.md) | Dataset strategy, metrics and test methodology |
| [15-release-and-open-source.md](15-release-and-open-source.md) | Packaging, licensing and release approach |
| [16-open-questions-and-approval.md](16-open-questions-and-approval.md) | Decisions requiring review and approval |

## Status vocabulary

- **Discussed:** Explicitly established during design discussions.
- **Proposed:** A recommended design that still requires review.
- **Open:** No final decision has been made.
- **Deferred:** Excluded from the MVP, but potentially relevant later.

## Review rules

1. Do not treat a proposed schema as immutable until approved.
2. Do not start model training against unstable contracts.
3. Keep MVP implementation smaller than the long-term architecture.
4. Prefer deterministic infrastructure over adding another neural model without evidence.
5. Preserve provenance for user-provided knowledge.
6. Keep the three neural models specialised, with different model-specific input and output contracts.
7. The shared Presentation IR is an application-level representation, not a universal neural-model input schema.

## Current product statement

Transform user-supplied knowledge into structured, visually composed HTML presentations using three specialised neural models: NarrativeLM, CanvasMind and SVGGen.

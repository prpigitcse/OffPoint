# 15 — Release and Open-Source Strategy

**Specification release:** 0.1.1  
**Updated:** 21 December 2026  
**Status:** Proposed release strategy  
**Project:** OffPoint

## 1. Release philosophy

Release the application and research artefacts in a way that supports reproducibility and honest evaluation. Do not publish model weights or datasets until training-data rights, dependency licences, privacy and security implications have been reviewed.

## 2. Potential public artefacts

Subject to licensing and release review:
- Application source code.
- Model architecture definitions and training code.
- Model weights.
- Model-specific contracts and schemas.
- Tokenizers and vocabulary files.
- Training configurations and experiment logs.
- Dataset documentation and permitted datasets.
- Evaluation scripts and results.
- Model cards and limitation statements.
- Reproduction instructions.
- Renderer and PAP specifications.

## 3. Repository organisation

The current repository contains the web application and the Phase 01 specification package. A possible future monorepo layout is:

```text
offpoint/
├── apps/
│   └── web/
├── packages/
│   ├── presentation-ir/
│   ├── model-adapters/
│   ├── action-protocol/
│   ├── action-engine/
│   └── renderer/
├── models/
│   ├── narrative-lm/
│   ├── canvas-mind/
│   └── svg-gen/
├── training/
├── datasets/
├── experiments/
├── evaluation/
└── public/
    └── specification/
        └── phase01/
```

This is a future organisation proposal, not a required immediate refactor. Keep the existing repository layout unless there is a concrete reason to change it.

## 4. Model documentation

Each model should document:
- Intended purpose and out-of-scope uses.
- Model-specific input/output contract and schema versions.
- Architecture and parameter count.
- Tokenizer and vocabulary.
- Training data provenance and licences.
- Training procedure and compute configuration.
- Evaluation methodology and results.
- Known limitations and failure modes.
- Reproduction instructions.

## 5. Versioning

Keep application, model, tokenizer, PIR schema, PAP schema and specification versions explicit. A model release should identify the compatible contract/schema versions. Changes that break stored project compatibility require a migration plan.

The Phase 01 package version in this release is 0.1.1. It is a specification-package version, not a claim that an MVP application or trained model has been released.

## 6. Release gates

Before a public application or model release:
- Review schema and API stability.
- Review security and untrusted input handling.
- Review dataset and dependency licences.
- Check privacy and user-content handling.
- Run reproducibility checks.
- Publish evaluation results and limitations.
- Verify project migration and revision restoration.
- Align application, model and schema versions.

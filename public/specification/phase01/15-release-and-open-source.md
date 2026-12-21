# 15 — Release and Open-Source Strategy

**Status:** Proposed
**Project:** OffPoint

## 1. Release philosophy

Do not publish model weights until they have been validated and their training-data and dependency licences have been reviewed.

## 2. Potential public artefacts

- Application source code.
- Model source and architecture definitions.
- Model weights, if release is permitted.
- Tokenisers and vocabulary files.
- Training configurations.
- Dataset documentation and permitted datasets.
- Evaluation scripts and results.
- Model cards.
- Reproduction instructions.
- Schema specifications and examples.

## 3. Repository organisation

Potential monorepo:

```text
presentation-ai/
├── apps/
│   └── web/
├── packages/
│   ├── presentation-ir/
│   ├── model-contracts/
│   ├── action-engine/
│   └── renderer/
├── models/
│   ├── narrative-lm/
│   ├── canvas-mind/
│   └── svg-gen/
├── training/
├── datasets/
├── experiments/
├── docs/
└── evaluation/
```

## 4. Model documentation

Each model should document:
- Intended purpose.
- Input/output contract.
- Architecture and parameter count.
- Training data and licences.
- Training procedure.
- Evaluation results.
- Known limitations.
- Intended and out-of-scope use.

## 5. Release gates

Before a public release:
- Schema and API stability review.
- Security review.
- Licence review.
- Reproducibility check.
- Evaluation report.
- Known limitations documented.
- Model and application versions aligned.

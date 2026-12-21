# 01 — Project Scope

**Status:** Draft for review
**Project:** OffPoint

## 1. Objective

Build an AI-assisted presentation generation system that converts user-provided knowledge into editable, structured HTML presentations.

The project is also a practical research and engineering exercise in:
- Training small specialised neural models.
- Designing model-specific tokenisers.
- Structured generation and constrained outputs.
- Mixed-precision training and efficient inference.
- Deterministic multi-model orchestration.
- Evaluation of specialised model collaboration.

## 2. Core product principle

The system should represent and communicate the knowledge supplied by the user. The MVP must not independently search the web or inject external knowledge.

NarrativeLM may reorganise, summarise and explain supplied material, but must distinguish source-supported statements from its own connective explanations and must not silently fabricate facts.

## 3. Planned neural models

1. **NarrativeLM:** Presentation narrative and content.
2. **CanvasMind:** Visual composition, layout, scenes and animation configuration.
3. **SVGGen:** Editable vector diagrams, illustrations and graphics.

Initial target: investigate models in approximately the 100–200M parameter range. This is a research target, not a proven capability guarantee. Final sizes depend on architecture experiments, dataset quality and evaluation.

## 4. MVP goals

- Create and manage multiple presentation projects.
- Accept user explanation and `.md` / `.txt` knowledge files.
- Provide explicit structured presentation constraints through UI controls.
- Generate slide narrative and content using NarrativeLM.
- Generate visual compositions using CanvasMind.
- Generate vector assets using SVGGen when needed.
- Store a canonical Presentation IR.
- Render HTML presentations.
- Support manual text editing and prompt-based editing for non-text aspects.
- Save automatically and maintain revision history.

## 5. Non-goals

The MVP is not intended to be:
- A general-purpose research agent.
- A web search or knowledge discovery product.
- A full PowerPoint replacement.
- A drag-and-drop design suite.
- A general-purpose coding agent.
- A general-purpose image generation platform.
- A system that guarantees factual correctness merely because content was supplied by a user.

## 6. Product principles

- Narrow model responsibilities.
- Strict, separate contracts for each model.
- Deterministic orchestration.
- Structured outputs instead of arbitrary executable code.
- Source traceability.
- Incremental edits instead of unnecessary full regeneration.
- Canonical structured source; rendered HTML is a build output.
- Simplicity in the MVP, with extension points for later capabilities.

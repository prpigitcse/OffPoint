# 10 — Orchestration, Presentation Actions and Execution

**Status:** Proposed
**Project:** OffPoint

## 1. Deterministic orchestrator

The orchestrator coordinates work but is not a neural model.

Responsibilities:
- Interpret the normalised presentation brief.
- Create tasks.
- Track dependencies.
- Route tasks to the appropriate model adapter.
- Manage retries and errors.
- Validate model outputs.
- Update PIR through controlled actions.

## 2. Task decomposition

A request becomes a task graph. Each task includes:
- Task ID.
- Task type.
- Target model.
- Input references.
- Dependencies.
- Expected output type.
- Execution status.

Example:

```json
{
  "task_id": "task-104",
  "model": "SVGGen",
  "task_type": "diagram.generate",
  "input_ref": "diagram-request-04",
  "depends_on": ["task-101"],
  "expected_output": "vector_ir"
}
```

Tasks can run in parallel when they do not depend on each other.

## 3. Routing

Use a capability registry mapping task types to models and adapters. Routing is deterministic and based on explicit task type, not free-form model self-selection.

## 4. Presentation Action Protocol (PAP)

PAP defines typed operations for changing PIR.

Candidate operation families:
- Create slide.
- Update slide.
- Delete slide.
- Reorder slide.
- Create content block.
- Update content block.
- Delete content block.
- Set composition.
- Create or update asset.
- Attach asset.
- Set animation.
- Update math source or style.

Each operation should specify target IDs, typed values, preconditions and expected effects.

## 5. Action Engine lifecycle

1. Receive proposed action.
2. Validate action schema.
3. Resolve target references.
4. Validate constraints and capabilities.
5. Apply to a working copy or transaction.
6. Validate resulting PIR.
7. Commit atomically.
8. Record history.
9. Trigger rendering of affected content.

On failure, rollback the transaction and report a structured error.

## 6. Model output versus action execution

A model output is a proposal, not permission to execute arbitrary code. The adapter converts validated output into approved application operations. The Action Engine remains the authority for state changes.

## 7. Targeted editing

For a user edit:
- Identify the target.
- Read relevant current PIR state.
- Build the appropriate model-specific request.
- Generate proposed changes.
- Validate and apply only affected operations.
- Save a revision.

Avoid regenerating the entire presentation when the request affects one slide or asset.

## 8. Error handling

Define:
- Schema error.
- Missing reference.
- Unsupported operation.
- Constraint violation.
- Model timeout.
- Invalid model output.
- Renderer failure.
- Transaction conflict.

Retry only errors that are plausibly transient or recoverable. Do not retry deterministic validation failures indefinitely.

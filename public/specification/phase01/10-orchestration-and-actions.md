# 10 — Orchestration, Presentation Actions and Execution

**Specification release:** 0.1.1  
**Updated:** 22 December 2026  
**Status:** Proposed execution model  
**Project:** OffPoint

## 1. Deterministic orchestrator

The orchestrator coordinates work but is not a neural model.

Responsibilities:
- Read the normalised presentation brief and current application state.
- Decompose requests into typed tasks.
- Track task dependencies and execution status.
- Route tasks through a capability registry to the correct model adapter.
- Manage timeouts, retries and errors.
- Validate model-specific outputs.
- Map accepted proposals to PAP operations.
- Trigger rendering and persistence after successful state updates.

## 2. Task decomposition

A user goal becomes a task graph. A task may contain:
- Task ID.
- Task type.
- Target model/adapter.
- Target project, slide, component or asset references.
- Input references.
- Dependencies.
- Expected output type.
- Constraints and budget.
- Execution status and error information.

Illustrative task:

```json
{
  "task_id": "task-104",
  "task_type": "vector.diagram.generate",
  "model": "SVGGen",
  "input_ref": "diagram-request-04",
  "depends_on": ["task-101"],
  "expected_output": "vector_ir"
}
```

Independent tasks may run in parallel after their dependencies are satisfied.

## 3. Task decomposition versus action generation

These are separate responsibilities:

- **Task decomposition:** Determine what work must happen and in what dependency order.
- **PAP action generation:** Determine which exact application-state mutations are proposed by the accepted result.

Do not collapse these into one unconstrained model response. The orchestrator plans tasks; adapters map validated output into typed application operations.

## 4. Routing

Use a deterministic capability registry mapping task types to specialised models and adapters. Routing must not depend on a model freely selecting itself or invoking arbitrary tools.

Examples:
- Stage A deck planning (bounded source overview + constraints → validated compact deck plan) and Stage B slide-wise content generation (target slide position, required compact deck outline, assigned source chunk, constraints, fixed max-length previous-slide excerpt, provenance) → NarrativeLM (same specialised model; no fourth neural planner).
- Layout/composition/animation specification → CanvasMind.
- Style validation, stylesheet-input preparation and Tailwind CSS compilation → deterministic style tooling (not a neural model).
- Diagram/vector asset generation or modification → SVGGen.
- Direct image-slot replacement → deterministic application operation, not a neural generation task.

For initial deck generation, the orchestrator executes NarrativeLM in two stages within the initial **1024-token context** budget: Stage A produces and validates a compact deck plan (reconciling requested `slide_count` with source sections deterministically without assuming chunk count equals slide count); Stage B then generates each slide individually, always including the compact **deck outline**, the allocated source chunk and a fixed max-length excerpt from the previous slide. NarrativeLM output is validated per slide before being mapped to PAP operations.

## 5. Presentation Action Protocol (PAP)

PAP is a typed application mutation protocol. Candidate operation families include:

- Create, update, delete and reorder slides.
- Create, update and delete content blocks.
- Set or update slide composition.
- Create, update and attach structured assets.
- Set or update supported animation specifications.
- Update LaTeX source or math style.
- Replace the asset reference in a permitted image slot.
- Update theme/design-token configuration (including validated CSS custom properties for optional primary/secondary colours).
- Update component-level allowlisted Tailwind utility classes and responsive overrides.
- Attach or remove approved scoped custom CSS references where utility classes are insufficient.
- Apply supported text-style or layout changes.

Each operation should define target IDs, typed values, preconditions, expected effects and relevant policy requirements. Exact operation schemas remain open.

PAP is not a universal neural request format. Models produce their own output structures; adapters map accepted output to PAP.

## 6. Action Engine lifecycle

1. Receive a candidate PAP operation or batch.
2. Validate operation schema and version.
3. Resolve target references.
4. Check component role, editability policy, Tailwind utility-class allowlist, design-token references and renderer capability.
5. Check constraints, custom CSS reference allowlists and numeric bounds.
6. Apply operations to a working copy or transaction.
7. Validate the resulting PIR and asset references.
8. Commit atomically.
9. Record a revision/history event.
10. Run deterministic style tooling where styling changed (validate utility classes/tokens, prepare stylesheet inputs, compile the Tailwind CSS artifact and verify completeness) and trigger rendering of affected content without unnecessarily regenerating the entire presentation stylesheet.

On failure, rollback the transaction and return a structured error. No partially applied state should be committed.

## 7. Image replacement operation

A direct image replacement must:
- Target an existing component classified as a user-replaceable image slot.
- Validate that the new asset is an allowed raster type and has passed image decoding and size checks.
- Update the slot's asset reference/version only.
- Preserve component ID, bounds, fit mode, clip, stacking order and animation reference.
- Ensure subsequent Tailwind styling changes on the slot or parent container do not alter the animation target or break clipping/layout bounds.
- Preserve or create an undo/revision record.
- Reject attempts to replace AI-managed vector visuals or protected components through the direct replacement path.

Animations target the stable component container, not the replaceable image node.

## 8. Model output versus execution authority

A model output is a proposal, not authority to execute code or mutate persistent state. The adapter validates it and maps it to approved PAP operations. The Action Engine is the only controlled path for applying those operations to PIR.

## 9. Targeted prompt-based editing

For prompt-based editing:
1. Resolve the user's target or ask the UI to identify an ambiguous target.
2. Read only the relevant current PIR state and constraints.
3. Decompose the requested change.
4. Build the appropriate model-specific request.
5. Generate and validate a proposal.
6. Map the proposal to targeted PAP operations.
7. Enforce editability and renderer policies.
8. Apply changes transactionally.
9. Save a revision and re-render affected content.

Prompt-based editing remains part of the MVP. Examples of targeted Tailwind-based edits include:
- "Make this heading larger and more prominent."
- "Increase the spacing between these sections."
- "Use a two-column layout."
- "Change the card background to the secondary theme colour."
- "Give this section rounded corners and a subtle shadow."
- "Make this slide less visually crowded."

CanvasMind inspects the relevant current composition and proposes targeted updates to the affected Tailwind classes, design tokens or layout properties. Deterministic style tooling validates the proposal and recompiles affected styling output where necessary. A targeted edit should not regenerate the complete presentation, entire slide or entire stylesheet unnecessarily when a local modification is sufficient.

## 10. Error handling

Define structured errors for:
- Invalid request schema.
- Invalid model output.
- Missing or stale reference.
- Unsupported operation.
- Editability-policy violation.
- Constraint or bounds violation.
- Asset validation failure.
- Model timeout or unavailable model.
- Renderer failure.
- Transaction conflict.

Retry only plausibly transient failures. Do not repeatedly retry deterministic schema or policy failures.

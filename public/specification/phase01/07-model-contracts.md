# 07 — Model-Specific Contracts

**Specification release:** 0.1.1  
**Updated:** 22 December 2026  
**Status:** Contract principles agreed; examples illustrative  
**Project:** OffPoint

## 1. Core rule: no universal model envelope

There is no common neural-model request envelope. The models are deliberately specialised and should not be forced into a broad generic schema.

Each model has its own:
- Request structure and payload vocabulary.
- Required and optional fields.
- Constraint representation.
- Expected output structure.
- Tokenizer and token vocabulary.
- Schema version and compatibility rules.
- Adapter, serializer, decoder and validator.

Application-level orchestration may share task metadata and references, but this does not create a shared neural input schema.

## 2. NarrativeLM contract

NarrativeLM uses a lightweight **two-stage workflow** (same specialised model — no fourth neural planner) within an initial **1024-token context** baseline (conditionally extendable to **2048 tokens** if evaluation shows context-driven repetition or unnecessary content).

### 2.1 Stage A — Deck planning

Before generating individual slides, NarrativeLM receives a bounded overview of the supplied knowledge and explicit presentation constraints, and proposes a compact **deck plan** that the application validates before use.

Illustrative Stage A input:

```json
{
  "stage": "deck_plan",
  "topic": "Backpropagation",
  "audience_level": "intermediate",
  "source_overview": [
    {
      "source_ref": "doc-01:section-01",
      "heading": "Motivation and training objective",
      "summary": "Why gradient-based updates are needed for layered networks."
    },
    {
      "source_ref": "doc-01:section-04",
      "heading": "Chain rule and backpropagation",
      "summary": "Computing parameter gradients layer by layer."
    }
  ],
  "presentation_requirements": {
    "requested_slide_count": 12,
    "content_depth": "detailed",
    "include_equations": true,
    "include_speaker_notes": true,
    "source_fidelity": "strict"
  }
}
```

Illustrative Stage A output (compact deck plan):

```json
{
  "objective": "Explain how backpropagation computes gradients efficiently.",
  "central_message": "Backpropagation applies the chain rule backward through the computational graph.",
  "progression_constraints": [
    "Introduce the forward pass before gradient flow.",
    "Avoid repeating chain-rule definitions introduced on earlier slides."
  ],
  "slides": [
    {
      "slide_index": 1,
      "slide_id": "slide-01",
      "title": "Motivation",
      "purpose": "Frame the training problem.",
      "key_concepts": ["loss function", "parameter updates"],
      "source_refs": ["doc-01:section-01"],
      "depends_on_concepts": []
    },
    {
      "slide_index": 4,
      "slide_id": "slide-04",
      "title": "Understanding Backpropagation",
      "purpose": "Connect forward activations to backward gradient propagation.",
      "key_concepts": ["chain rule", "local gradient"],
      "source_refs": ["doc-01:section-04"],
      "depends_on_concepts": ["forward pass", "loss function"]
    }
  ]
}
```

The deck plan is a **proposed generation artifact** and must be validated deterministically (required fields, ordering, ID uniqueness, valid `source_refs` and compact token budget) before Stage B begins.

### 2.2 Stage B — Slide-wise content generation

For each planned slide, NarrativeLM generates the slide individually. The compact **deck outline** derived from the validated Stage A plan is **required** in each Stage B request; the fixed max-length previous-slide excerpt provides additional local continuity and is not a substitute for the deck outline.

Illustrative Stage B input:

```json
{
  "stage": "slide_generate",
  "slide_position": {
    "slide_index": 4,
    "planned_slide_count": 12
  },
  "topic": "Backpropagation",
  "audience_level": "intermediate",
  "deck_outline": [
    {"slide_index": 1, "title": "Motivation", "purpose": "Frame the training problem."},
    {"slide_index": 2, "title": "Network Structure", "purpose": "Define layers and weights."},
    {"slide_index": 3, "title": "Forward Pass", "purpose": "Compute activations and loss."},
    {"slide_index": 4, "title": "Understanding Backpropagation", "purpose": "Apply the chain rule backward."}
  ],
  "source_chunk": {
    "source_ref": "doc-01:section-04",
    "text": "Backpropagation applies the chain rule..."
  },
  "previous_slide_excerpt": {
    "slide_id": "slide-03",
    "max_tokens": 128,
    "text": "The forward pass computes intermediate activations and the final loss..."
  },
  "presentation_requirements": {
    "content_depth": "detailed",
    "include_equations": true,
    "include_speaker_notes": true,
    "source_fidelity": "strict"
  }
}
```

Illustrative Stage B output:

```json
{
  "slide_id": "slide-04",
  "title": "Understanding Backpropagation",
  "content_blocks": [
    {
      "block_id": "block-01",
      "type": "paragraph",
      "text": "...",
      "provenance": ["doc-01:section-04"]
    }
  ],
  "speaker_notes": "..."
}
```

Potential content types include heading, paragraph, bullet list, numbered list, quote, code, math, table and callout. The final set remains to be validated.

NarrativeLM does not receive renderer-specific layout instructions or a generic shared model envelope.

## 3. CanvasMind contract

CanvasMind receives selected slide content from application state, the design constraints, the active design-token configuration, the approved Tailwind utility vocabulary reference and the supported component/renderer capability set. Its contract remains independent of NarrativeLM and SVGGen — there is no universal neural-model request envelope.

Illustrative input:

```json
{
  "target_slide": {
    "slide_id": "slide-01",
    "content_refs": ["block-01", "block-02"]
  },
  "visual_constraints": {
    "style": "modern",
    "theme": "dark",
    "density": "moderate",
    "animation_level": "subtle"
  },
  "theme_tokens": {
    "token_set_ref": "theme-default-dark",
    "primary_color": "#2563eb",
    "secondary_color": "#7c3aed"
  },
  "style_system": {
    "engine": "tailwind_css",
    "utility_allowlist_ref": "tailwind-mvp-v1",
    "responsive_breakpoints": ["sm", "md", "lg", "xl"]
  },
  "canvas": {
    "width": 1920,
    "height": 1080
  },
  "renderer_capabilities": {
    "html": true,
    "tailwind_css": true,
    "scoped_custom_css": true,
    "svg_assets": true,
    "gsap_animations": true,
    "mathjax": true,
    "native_3d_runtime": false
  },
  "edit_context": {
    "mode": "generate",
    "target_component_ids": []
  }
}
```

Illustrative output:

```json
{
  "slide_id": "slide-01",
  "layout_id": "two-column-content",
  "components": [
    {
      "component_id": "component-01",
      "source_block_id": "block-01",
      "kind": "text",
      "bounds": {"x": 120, "y": 260, "width": 900, "height": 240},
      "tailwind_classes": [
        "flex",
        "flex-col",
        "gap-4",
        "text-3xl",
        "font-semibold",
        "text-theme-text"
      ],
      "token_refs": {
        "surface": "color.surface.primary",
        "text": "color.text.primary",
        "spacing": "space.section"
      },
      "responsive": {
        "md": ["text-4xl", "gap-6"]
      },
      "custom_css_refs": []
    },
    {
      "component_id": "image-slot-01",
      "kind": "image_slot",
      "role": "user_replaceable_media",
      "asset_ref": "asset-001",
      "tailwind_classes": ["rounded-xl", "overflow-hidden", "shadow-md"],
      "custom_css_refs": []
    }
  ],
  "modifications": [],
  "asset_requests": [],
  "animation_specs": []
}
```

For prompt-based editing, `edit_context` can reference an existing slide/component state so CanvasMind returns targeted `modifications` (such as adding, removing or replacing specific allowlisted Tailwind classes, design-token references or layout properties) instead of regenerating the full slide. `custom_css_refs` may only reference approved or reviewed scoped CSS requirements when utility classes are genuinely insufficient.

### 3.1 Tailwind deterministic compilation and validation boundary

Neural generation and stylesheet compilation are separate responsibilities. Tailwind normally generates CSS only for class names discoverable during its build process, so runtime-generated class names emitted by CanvasMind may not exist in the compiled stylesheet. Therefore:

- **CanvasMind (neural generation):** Selects approved Tailwind utility classes, design-token references, layout decisions, responsive overrides, targeted edit modifications and justified custom CSS requirements. It does not generate or control Tailwind build configuration, compilation processes or executable CSS, and it does not redefine the application's design-token schema.
- **Deterministic style tooling (validation and compilation):** Validates every model-generated class name, responsive variant and design-token reference against the application's supported vocabulary; resolves structured style properties; prepares stylesheet inputs (using a generated class manifest, generated source files, controlled build input or another deterministic method — without prescribing a single Tailwind v4-specific safelisting mechanism); invokes the configured Tailwind compiler; verifies completeness of the resulting CSS artifact; and associates the compiled stylesheet with the presentation build.
- **HTML renderer:** Consumes only the compiled, validated CSS artifact alongside PIR, composition, vector assets, GSAP specs and MathJax configuration/LaTeX. It must not rely on arbitrary runtime-generated class names absent from the compiled stylesheet.
- Avoid constructing arbitrary Tailwind class names dynamically from unconstrained model output (such as arbitrary hex values or ad-hoc spacing strings).
- Use deterministic application-side mapping from structured design tokens (including optional user-selected primary and secondary colours) to supported utilities or validated CSS custom properties.

CanvasMind must use only supported component types, allowlisted utility classes, approved design tokens and valid animation targets. It may describe a replaceable image slot but must not grant permission to replace an arbitrary visual.

## 4. SVGGen contract

SVGGen receives a focused vector-generation or vector-modification request.

Illustrative input:

```json
{
  "vector_task": {
    "kind": "neural_network_diagram",
    "layers": [4, 6, 4, 2],
    "show_connections": true,
    "show_labels": true
  },
  "appearance": {
    "style": "minimal",
    "palette": "dark",
    "complexity": "moderate"
  },
  "canvas": {"width": 800, "height": 450}
}
```

Illustrative output:

```json
{
  "asset_id": "asset-001",
  "representation": "vector_ir",
  "view_box": [0, 0, 800, 450],
  "elements": [
    {
      "element_id": "node-01",
      "type": "circle",
      "geometry": {"cx": 100, "cy": 100, "r": 14}
    }
  ]
}
```

The vector vocabulary and grammar must be bounded and validated. Arbitrary SVG/JavaScript is not an accepted substitute for structured output. SVGGen is not required to emit Tailwind utility classes for vector elements; it retains control over vector geometry, paths, connectors, fills and strokes through its structured vector IR.

## 5. Adapter responsibilities

Each adapter owns:
- Model-specific request construction.
- Schema version selection.
- Serialization and tokenization.
- Inference invocation.
- Decoding and output parsing.
- Schema and domain validation.
- Conversion of accepted proposals into candidate PAP operations.
- Error translation into application-level error categories.

Adapters must not leak one model's token vocabulary or payload assumptions into another model.

## 6. Contract requirements

For each model, define:
- Versioned request and response schemas.
- Required/optional fields and enumerations.
- Maximum field lengths and collection sizes.
- Context and output token budgets.
- Output grammar and decoding constraints.
- Error behaviour and timeout policy.
- Determinism settings where relevant.
- Compatibility and migration rules.

## 7. Validation layers

1. Validate the request before inference.
2. Validate decoded output against the model-specific schema.
3. Validate IDs, references, dimensions and supported operations.
4. Validate semantic constraints where deterministic checks are possible.
5. Map accepted output to PAP; do not directly trust model output as executable state mutation.

Schema validity does not guarantee semantic correctness.

# 07 — Model-Specific Contracts

**Specification release:** 0.1.1  
**Updated:** 21 December 2026  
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

NarrativeLM receives a focused content-generation request, including the user's intent, explicit presentation constraints and bounded source material with provenance.

Illustrative input:

```json
{
  "topic": "Backpropagation",
  "audience_level": "intermediate",
  "source_sections": [
    {
      "source_ref": "doc-01:section-04",
      "text": "Backpropagation applies the chain rule..."
    }
  ],
  "presentation_requirements": {
    "slide_count": 12,
    "content_depth": "detailed",
    "include_equations": true,
    "include_speaker_notes": true,
    "source_fidelity": "strict"
  }
}
```

Illustrative output:

```json
{
  "slides": [
    {
      "slide_id": "slide-01",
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
  ]
}
```

Potential content types include heading, paragraph, bullet list, numbered list, quote, code, math, table and callout. The final set remains to be validated.

NarrativeLM does not receive renderer-specific layout instructions or a generic shared model envelope.

## 3. CanvasMind contract

CanvasMind receives selected slide content from application state, the design constraints and the supported component/renderer capability set.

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
  "canvas": {
    "width": 1920,
    "height": 1080
  },
  "renderer_capabilities": {
    "html_css": true,
    "svg_assets": true,
    "gsap_animations": true,
    "mathjax": true,
    "native_3d_runtime": false
  }
}
```

Illustrative output:

```json
{
  "slide_id": "slide-01",
  "layout_id": "title-and-content",
  "components": [
    {
      "component_id": "component-01",
      "source_block_id": "block-01",
      "kind": "text",
      "bounds": {"x": 120, "y": 260, "width": 900, "height": 240}
    },
    {
      "component_id": "image-slot-01",
      "kind": "image_slot",
      "role": "user_replaceable_media",
      "asset_ref": "asset-001"
    }
  ],
  "asset_requests": [],
  "animation_specs": []
}
```

CanvasMind must use only supported component types and animation targets. It may describe a replaceable image slot but must not grant permission to replace an arbitrary visual.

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

The vector vocabulary and grammar must be bounded and validated. Arbitrary SVG/JavaScript is not an accepted substitute for structured output.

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

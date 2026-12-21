# 07 — Model-Specific Contracts

**Status:** Proposed; schemas are illustrative, not final
**Project:** OffPoint

## 1. Core rule

There is no universal neural-model request envelope.

Each model has:
- Its own request structure.
- Its own payload vocabulary.
- Its own constraints.
- Its own expected output structure.
- Its own tokenizer.
- Its own versioned schema.

The orchestrator uses separate adapters to build and validate each request.

## 2. NarrativeLM contract

Illustrative input:

```json
{
  "topic": "Backpropagation",
  "audience": "intermediate",
  "knowledge": [
    {
      "source_id": "doc-01",
      "section_id": "section-04",
      "text": "Backpropagation applies the chain rule..."
    }
  ],
  "requirements": {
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
      "blocks": [
        {
          "block_id": "block-01",
          "type": "paragraph",
          "text": "..."
        }
      ],
      "speaker_notes": "...",
      "source_refs": ["doc-01:section-04"]
    }
  ]
}
```

Potential content block types: heading, paragraph, bullet_list, numbered_list, quote, code, math, table, callout.

## 3. CanvasMind contract

Illustrative input:

```json
{
  "slide": {
    "slide_id": "slide-01",
    "title": "Understanding Backpropagation",
    "content_blocks": [
      {
        "id": "block-01",
        "type": "paragraph",
        "text": "..."
      }
    ]
  },
  "design": {
    "style": "modern",
    "theme": "dark",
    "density": "moderate"
  },
  "viewport": {
    "width": 1920,
    "height": 1080
  },
  "capabilities": {
    "html": true,
    "pixijs": true,
    "threejs": true,
    "gsap": true,
    "svg_assets": true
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
      "bounds": {
        "x": 120,
        "y": 260,
        "width": 900,
        "height": 240
      }
    }
  ],
  "asset_requests": [],
  "animation_specs": []
}
```

## 4. SVGGen contract

Illustrative input:

```json
{
  "diagram": {
    "type": "neural_network",
    "layers": [4, 6, 4, 2],
    "show_connections": true,
    "show_labels": true
  },
  "appearance": {
    "style": "minimal",
    "palette": "dark",
    "complexity": "moderate"
  },
  "canvas": {
    "width": 800,
    "height": 450
  }
}
```

Illustrative output:

```json
{
  "asset_id": "asset-001",
  "type": "vector_ir",
  "viewbox": [0, 0, 800, 450],
  "elements": [
    {
      "id": "node-01",
      "type": "circle",
      "cx": 100,
      "cy": 100,
      "r": 14
    }
  ]
}
```

## 5. Contract requirements

For each model define:
- Schema version.
- Required and optional fields.
- Enumerated values.
- Maximum lengths and collection sizes.
- Token budget.
- Output grammar.
- Error behaviour.
- Deterministic decoding settings where appropriate.
- Compatibility and migration rules.

## 6. Validation

Validate:
1. Input structure before inference.
2. Output structure after inference.
3. IDs and references.
4. Numeric bounds and supported operations.
5. Semantic constraints where deterministic checks are possible.

Schema-valid output is not automatically semantically correct.

## 7. Adapter responsibilities

Each adapter handles model-specific serialisation, tokenisation, inference, decoding and validation. The adapters must not leak one model's token vocabulary or payload assumptions into another model.

# 09 — Presentation Intermediate Representation (PIR)

**Status:** Critical proposed specification; requires detailed review
**Project:** OffPoint

## 1. Purpose

Presentation IR is the canonical structured representation of a project/presentation. It separates source content and presentation structure from the rendered HTML.

It is an application-level contract, not a common neural-model input format.

## 2. Design goals

- Stable IDs for projects, slides, blocks and assets.
- Explicit content types.
- Separation of content from layout.
- Support for HTML, SVG, PixiJS, Three.js and animation references.
- Preserve original LaTeX source.
- Support targeted modifications.
- Support snapshots and deterministic rendering.
- Maintain provenance from generated content to user knowledge.

## 3. Proposed top-level structure

```json
{
  "pir_version": "0.1",
  "presentation_id": "presentation-001",
  "metadata": {
    "title": "Backpropagation",
    "created_at": "...",
    "updated_at": "..."
  },
  "settings": {
    "width": 1920,
    "height": 1080,
    "theme": "dark"
  },
  "sources": [],
  "assets": [],
  "slides": []
}
```

## 4. Slide structure

```json
{
  "slide_id": "slide-01",
  "order": 1,
  "title": "Introduction",
  "content": [],
  "composition": {},
  "background": {},
  "animations": []
}
```

## 5. Content block types

Candidate types:
- heading
- paragraph
- bullet_list
- numbered_list
- quote
- code
- math
- table
- callout
- image
- asset_reference

Each type should have its own validated properties.

## 6. Math representation

Store source LaTeX, not only a rendered image.

```json
{
  "id": "equation-01",
  "type": "math",
  "source": "\\frac{dJ}{d\\theta}",
  "display_mode": "block",
  "numbered": false,
  "style": {
    "font_size": 32,
    "color": "#FFFFFF",
    "alignment": "center"
  },
  "renderer": "mathjax"
}
```

Rendering success does not prove mathematical correctness.

## 7. Provenance

Content blocks should optionally reference source document IDs and source chunk IDs. Distinguish:
- Directly source-derived content.
- Summarised or paraphrased content.
- Model-generated connective explanation.
- User-authored edits.

The exact provenance vocabulary needs review.

## 8. Composition

Composition data should refer to content block IDs rather than duplicating their text. This allows content edits without invalidating layout references unnecessarily.

## 9. Assets

Assets should have stable IDs, types, storage references, dimensions and version identifiers. SVG vector IR, images and scene configurations should be addressable independently.

## 10. Open design questions

- Should PIR be JSON only, or use a typed internal object model with JSON serialisation?
- How should responsive dimensions be represented?
- Should layout be stored per slide or per component?
- How should speaker notes be represented?
- How should source references survive block splitting and merging?
- Which animation primitives are supported in the first renderer?
- How should schema migration work?

## 11. Importance

PIR affects every model, the renderer, editing, persistence and training data. It should be reviewed before building large datasets or training against final output schemas.

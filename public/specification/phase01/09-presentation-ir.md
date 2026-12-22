# 09 — Presentation Intermediate Representation (PIR)

**Specification release:** 0.1.1  
**Updated:** 22 December 2026  
**Status:** Critical proposed application specification; requires implementation review  
**Project:** OffPoint

## 1. Purpose

Presentation IR is the canonical structured representation of a presentation project. It separates source content, composition, assets and interaction behaviour from rendered HTML.

PIR is an **application-level representation**. It is not a shared neural-model input schema. Each model adapter selects and transforms the relevant PIR state into that model's own request contract.

## 2. Design goals

- Stable IDs for projects, presentations, slides, content blocks, components and assets.
- Explicit content types and validated properties.
- Separation of content, layout/composition and styling without duplicating style data redundantly.
- Support for HTML structure, allowlisted Tailwind CSS utility classes, design-token references, theme configuration, optional scoped custom CSS references, structured vectors, raster media, LaTeX source and supported animation references.
- Targeted modifications without regenerating the whole presentation.
- Deterministic rendering from versioned state and assets where practical.
- Provenance from generated content to supplied knowledge.
- Explicit distinction between replaceable media, AI-managed visuals and protected components.
- Stable component wrappers for animation and replacement safety.

## 3. Illustrative top-level representation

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
  "theme": {
    "token_set_ref": "theme-default-dark",
    "custom_properties": {
      "--color-primary": "#2563eb",
      "--color-secondary": "#7c3aed"
    },
    "design_tokens": {
      "colors": {
        "primary": "var(--color-primary)",
        "secondary": "var(--color-secondary)",
        "background": "surface.canvas",
        "surface": "surface.card",
        "text_primary": "text.primary",
        "text_muted": "text.muted"
      },
      "typography_scale": "default",
      "spacing_scale": "default",
      "radius_scale": "default",
      "shadow_scale": "default",
      "breakpoints": ["sm", "md", "lg", "xl"]
    }
  },
  "custom_css_refs": [],
  "sources": [],
  "assets": [],
  "slides": []
}
```

This is a conceptual sketch. The final serialisation format and schema are open.

## 4. Slide and content model

A slide should have a stable slide ID, order, title reference/content, content block references, composition data, background configuration and supported animation references.

Candidate content block types:
- Heading.
- Paragraph.
- Bullet or numbered list.
- Quote.
- Code.
- Math.
- Table.
- Callout.
- Image-slot reference.
- Structured asset reference.

Each content type should have its own validated properties. Composition should refer to content block IDs rather than duplicating their text.

## 4.1 Theme, design tokens and component styling

Content, composition and styling remain logically separated in PIR:

- **Theme configuration (`theme`):** Owned by the application's design-token schema. Holds the active theme reference, validated CSS custom properties (including the user's optional primary and secondary colour selections) and structured design-token settings covering background/surface colours, text emphasis levels, typography scale, spacing scale, border radius, shadows, layout dimensions and responsive breakpoints. CanvasMind selects and references available tokens but does not redefine the schema.
- **Component-level style configuration:** Components may store:
  - `tailwind_classes`: allowlisted Tailwind utility classes for layout, spacing, typography, colours, borders, shadows, radius and alignment.
  - `token_refs`: references to application-level design tokens mapped deterministically to supported utilities or CSS custom properties.
  - `responsive`: breakpoint-keyed allowlisted utility overrides.
  - `custom_css_refs`: optional references to approved scoped custom CSS rules when utility classes are insufficient.

Illustrative component style object:

```json
{
  "component_id": "card-01",
  "type": "container",
  "style": {
    "tailwind_classes": ["flex", "flex-col", "gap-4", "rounded-xl", "shadow-sm", "p-6"],
    "token_refs": {
      "background": "color.surface.card",
      "accent": "color.secondary"
    },
    "responsive": {
      "md": ["flex-row", "p-8"]
    },
    "custom_css_refs": []
  }
}
```

Key boundaries:
- Tailwind class references must not replace semantic component properties (such as `type`, `role`, `layout.fit`, `bounds` or `edit_policy`).
- Tailwind class references must not replace SVGGen's structured vector IR (geometry, paths, connectors, fills and strokes stay in the vector asset).
- Avoid storing redundant style values in multiple places (for example, duplicating the same colour as both a hardcoded hex value and a theme token reference).
- Manual text-style edits and optional colour selections should update the relevant structured style/token fields cleanly through the Action Engine.
- Compiled CSS artifacts are build outputs produced by deterministic style tooling from PIR's validated style references — they are not authored by CanvasMind or treated as canonical state.

## 5. Component roles and editability

The MVP needs a minimal, explicit classification sufficient to validate direct edits.

### 5.1 User-replaceable image slot

A replaceable image slot is a stable component wrapper that references a raster image asset. The user may replace the underlying asset, but the replacement operation must preserve the slot's identity and protected layout properties.

Illustrative component:

```json
{
  "component_id": "image-slot-01",
  "type": "image_slot",
  "role": "user_replaceable_media",
  "asset_ref": "asset-001",
  "layout": {
    "width": 640,
    "height": 360,
    "fit": "cover",
    "clip_ref": "clip-01",
    "z_index": 3
  },
  "animation": {
    "target": "component_container",
    "timeline_ref": "timeline-01"
  },
  "edit_policy": {
    "replace_asset": true,
    "change_frame": false,
    "move_component": false,
    "crop_within_frame": true
  }
}
```

The precise field names are illustrative. The invariant is that replacement changes the asset reference/version, not the component identity, frame, clipping, stacking order or animation target.

### 5.2 AI-managed structured visual

Diagrams, charts, flowcharts and connected technical illustrations are structured visuals, typically represented through SVGGen vector IR. They should not be treated as generic user-replaceable image slots.

Illustrative component:

```json
{
  "component_id": "diagram-01",
  "type": "vector_visual",
  "role": "ai_managed_structured_visual",
  "asset_ref": "vector-asset-01",
  "edit_policy": {
    "replace_asset": false,
    "modify_structure": "prompt_based_ai",
    "modify_style": "prompt_based_ai"
  }
}
```

The MVP may use a simple policy value rather than a fully configurable permission framework. Prompt-based editing remains available for supported changes.

### 5.3 Protected layout and animation component

Containers, clipping masks, overlays, layout frames, decorative structural elements and animation targets may be protected from arbitrary replacement. Changes should use approved prompt-based operations or internal renderer/layout rules.

## 6. Animation representation

Animation data should reference stable component IDs or stable wrapper/container IDs. For replaceable image slots, GSAP timelines target the wrapper/container, not the inner replaceable image asset node.

This allows the asset to be replaced without breaking the animation binding. The asset itself should not be the persistent animation identity.

## 7. Math representation

Store original LaTeX source rather than only a rendered image.

```json
{
  "block_id": "equation-01",
  "type": "math",
  "source": "\frac{dJ}{d\theta}",
  "display_mode": "block",
  "style": {
    "font_size": 32,
    "alignment": "center"
  },
  "renderer": "mathjax"
}
```

Successful typesetting does not prove mathematical correctness.

## 8. Provenance model

Content blocks should optionally reference source document IDs and source chunk IDs. Distinguish at least:
- Directly source-derived content.
- Summarised or paraphrased content.
- Model-generated connective explanation.
- User-authored edits.

The exact provenance vocabulary and behaviour after block splitting/merging remain open.

## 9. Asset model

Assets should have stable IDs, type, storage reference, dimensions, media type, version and provenance/ownership metadata where relevant. Candidate asset categories:
- User-uploaded raster image.
- SVGGen structured vector asset.
- Renderer-managed resource.

Asset versions must be independently addressable so a revision can restore the exact asset state it referenced.

## 10. Validation requirements

PIR validation should check:
- Unique and stable IDs.
- Referential integrity.
- Valid content block types and properties.
- Valid component bounds and renderer capabilities.
- Asset type compatibility with component role.
- Editability policy for requested operations.
- Animation targets and timeline references.
- Valid LaTeX source representation fields.
- Supported Tailwind utility classes against the controlled allowlist (no unvalidated runtime-only class names).
- Valid design-token references, theme CSS custom property formats and optional custom CSS references.
- Non-conflicting style fields on image slots and protected components so styling cannot break frame bounds, clipping or animation bindings.
- Supported style and animation values.

## 11. Open design questions

- JSON-only persistence versus typed internal objects with JSON serialisation.
- Responsive dimensions and breakpoints.
- Exact design-token schema, scale values and CSS custom property naming conventions.
- Per-slide versus per-component layout ownership.
- Speaker-note structure.
- Exact policy vocabulary and operation permissions.
- Provenance behaviour when content is split or merged.
- MVP GSAP animation subset.
- Schema migration and compatibility policy.
- Whether background images use the same slot abstraction or a related component type.

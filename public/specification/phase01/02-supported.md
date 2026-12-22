# 02 — Supported in the MVP

**Specification release:** 0.1.1  
**Updated:** 22 December 2026  
**Status:** Provisionally reviewed  
**Project:** OffPoint

This document describes the first-release capability boundary. Items marked as MVP are in scope; detailed limits and schemas may still require validation.

## 1. User input

### 1.1 Structured presentation constraints

The UI should provide sensible defaults and allow optional fields where appropriate. Initial fields:

- Presentation type.
- Target audience.
- Slide count or target slide count.
- Content depth.
- Design style and theme.
- Optional primary and secondary colour selector (mapped to controlled theme tokens or validated CSS custom properties).
- Visual complexity.
- Animation level.
- Mathematical-content preference.
- Speaker-notes preference.

These fields are explicit application data. Do not infer them again from free text when the user has already set them.

### 1.2 Natural-language explanation

A single explanation field captures the topic, purpose, intended message, concepts to emphasise, exclusions and additional context. It is supplemental context and instructions, not a replacement for the mandatory knowledge file.

### 1.3 Required knowledge files

At least one valid knowledge file is required:

- Markdown (`.md`).
- Plain text (`.txt`).

Multiple files may be supported subject to configurable file-count, size and context limits. Original files are preserved; parsing creates derived representations and must not overwrite the original source.

### 1.4 Presentation media assets

Separate from knowledge files, users may upload raster images for use in presentations. Initial candidate formats:

- PNG.
- JPEG/JPG.
- WebP.

These assets may be assigned to explicit user-replaceable image slots. They are not parsed as knowledge sources and do not satisfy the mandatory `.md`/`.txt` requirement.

## 2. Knowledge handling

MVP input processing includes:

- Text encoding validation and line-ending normalisation.
- Markdown heading and block recognition through a mature parser.
- Paragraph, ordered/unordered list, table, blockquote and fenced-code recognition where supported.
- Preservation of inline and block LaTeX source text.
- TXT paragraph detection and line-range preservation.
- Logical segmentation by document structure and lightweight text heuristics.
- Source filename, document ID, heading path and line-range provenance where available.
- Separate treatment of explanation-field content and uploaded knowledge.

External web search, external retrieval and external source injection are not supported in the MVP.

## 3. Neural generation

- NarrativeLM generates slide structure, titles, content blocks, summaries, equations and speaker notes where requested.
- CanvasMind generates visual hierarchy, component layouts, dimensions, Tailwind CSS-based composition using approved utility classes and design tokens, and supported animation specifications.
- SVGGen generates or modifies structured vector assets when a composition task requires them.
- Each model uses its own request and response schema through its own adapter.
- The orchestrator may execute independent tasks in parallel.
- Model output is validated before it is converted into application state changes.

## 4. Presentation output and rendering

- HTML is the initial presentation output format for slide structure.
- Tailwind CSS is the primary styling and design-control system, driven by an application-owned utility vocabulary and design-token schema; deterministic tooling validates styling proposals and compiles the CSS artifact consumed by the renderer.
- Scoped custom CSS is permitted where Tailwind utility classes are insufficient (such as complex visual effects or specialised renderer behaviour).
- SVG.js supports SVG construction/manipulation for structured vector graphics.
- GSAP supports the defined animation subset targeting stable containers.
- MathJax renders stored LaTeX source.
- No native PixiJS or Three.js scene runtime is required in the MVP.

## 5. Editing

### 5.1 Manual text editing

- Edit text in supported content blocks.
- Add and delete text blocks.
- Change font family, font size, colour and alignment.
- Undo and redo supported edits.
- Persist edits through PIR and the Action Engine.

### 5.2 Direct image replacement

- Upload a supported raster image.
- Select an explicitly designated user-replaceable image slot.
- Replace the slot's asset reference while preserving its component identity and layout frame.
- Support a fit mode such as `cover` or `contain`; crop adjustment may be included within the slot bounds.
- Preserve clipping, stacking order and animation binding.

Direct replacement is not available for SVGGen diagrams, charts, connected illustrations, layout containers or protected animation components.

### 5.3 Prompt-based AI editing

Prompt-based editing remains an MVP capability. It can request supported targeted changes to:

- Layout and composition.
- Visual hierarchy, approved Tailwind utility classes, design-token references and style.
- Structured SVG/vector assets.
- Supported animation settings.
- Other non-text visual refinements represented in PIR.
- Text content when routed to the appropriate model, while manual text editing remains available.

The orchestrator determines the task and model. The model proposes changes; validated PAP operations and the Action Engine apply them. Targeted edits should avoid regenerating the complete presentation unnecessarily.

### 5.4 Basic component editability boundary

The MVP must minimally distinguish:

1. User-replaceable image slots.
2. AI-managed structured visuals.
3. Protected layout and animation components.

The detailed future-facing editability-policy system may be richer later. The MVP only needs enough explicit metadata and validation to prevent an image replacement or prompt edit from unintentionally changing protected structure.

## 6. Project and revision management

- Multiple projects.
- Create, open, rename, duplicate, archive or delete projects.
- Recent-project listing and project search.
- Automatic saving.
- Revision snapshots and operation history.
- Named revisions and revision notes.
- Restore a previous revision.
- Asset version references sufficient to restore the image/vector state associated with a revision.

Storage implementation remains open.

## 7. MVP technology baseline

| Concern | MVP baseline |
|---|---|
| Application UI | Existing web application stack; implementation details reviewed separately |
| Slide structure | HTML |
| Primary styling and design control | Tailwind CSS (application-owned utility vocabulary + deterministic compilation tooling) |
| Custom styling (where needed) | Scoped CSS |
| Design tokens and theming | Application-level design tokens mapped to Tailwind utilities and validated CSS custom properties |
| Vector construction/manipulation | SVG.js |
| Animation | GSAP |
| Mathematical typesetting | MathJax |
| Structured presentation state | Presentation IR |
| Controlled updates | PAP and Action Engine |
| 2D/3D scene engines | No PixiJS or Three.js dependency in MVP |

## 8. Explicitly not supported

- PDF/DOCX/PPTX knowledge ingestion.
- External web or academic search.
- User-uploaded SVG, GIF or video as image-slot assets in the initial baseline.
- Arbitrary direct replacement of every visual element.
- Manual SVG node/path editing.
- Manual 3D object manipulation.
- Full animation timeline editing.
- Drag-and-drop freeform slide layout editing.
- A manual CSS editor.
- A separate neural design-token model.
- Arbitrary model-generated CSS or JavaScript execution.
- A component marketplace or theme marketplace.
- PPTX/PDF/video export.

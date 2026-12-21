# 02 — Supported in the MVP

**Status:** Draft baseline
**Project:** OffPoint

## 1. User input

### Structured constraints

Proposed UI fields:
- Presentation type.
- Target audience.
- Slide count.
- Content depth.
- Design style.
- Colour theme.
- Visual complexity.
- Animation level.
- Mathematical content preference.
- Speaker notes preference.

The UI should provide sensible defaults. The user should not need to fill every field.

### Natural-language explanation

One text area allows the user to describe:
- Topic and intended message.
- Concepts that must be covered.
- Desired emphasis.
- Things to avoid.
- Context not captured by structured fields.

### Knowledge files

Supported:
- Markdown (`.md`).
- Plain text (`.txt`).
- Multiple files per project/presentation, subject to configurable file and total-context limits.

The original uploaded file must be preserved. Parsing produces derived representations and must not overwrite the source.

## 2. Knowledge handling

- Text extraction.
- Markdown heading and block recognition.
- Paragraph, list, table, blockquote and fenced-code recognition where present.
- Basic text encoding validation and normalisation.
- Logical segmentation by Markdown structure and text heuristics.
- Source filename and section/line provenance.
- User explanation may be included as a separate knowledge/instruction source.

No external search or retrieval is performed in the MVP.

## 3. Generation

- NarrativeLM generates presentation content.
- CanvasMind generates visual composition.
- SVGGen generates vector assets where requested by the composition plan.
- LaTeX source can be represented in the Presentation IR and rendered using MathJax.
- HTML is the initial output format.

## 4. Editing

- Manual editing of text content.
- Add and delete text blocks.
- Change text size, font family, colour and alignment.
- Prompt-based editing of layout, graphics, scenes and animation.
- Undo/redo.
- Save modifications through the same IR update mechanism.

## 5. Project and revision management

- Multiple projects.
- Create, open, rename, duplicate and delete/archive projects.
- Automatic saving.
- Revision snapshots.
- Revision history and restoration.
- Named revisions and change records.

## 6. Rendering technologies under consideration

- HTML/CSS for slide structure and text.
- SVG.js for SVG manipulation/execution.
- PixiJS for 2D scenes.
- Three.js for 3D scenes.
- GSAP for animation.
- MathJax for LaTeX rendering.

These are proposed implementation choices and should be validated against the complexity and performance of the MVP.

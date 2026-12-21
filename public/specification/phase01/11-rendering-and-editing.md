# 11 — Rendering and Editing

**Status:** Proposed MVP design
**Project:** OffPoint

## 1. Output

HTML is the only planned output format for the initial release. Rendered HTML is a build artifact; PIR and referenced assets remain canonical.

## 2. Rendering responsibilities

- Convert slide and content IR to HTML.
- Apply CSS theme and layout.
- Render mathematical expressions through MathJax.
- Resolve SVG assets.
- Mount PixiJS or Three.js scenes when specified.
- Apply GSAP animation configurations.
- Handle slide navigation and presentation playback.

## 3. Rendering technologies

Candidate stack:
- React / Next.js for application UI.
- HTML/CSS for slides.
- SVG.js for SVG construction and manipulation.
- PixiJS for 2D scenes.
- Three.js for 3D scenes.
- GSAP for animation.
- MathJax for LaTeX.

Validate the necessity of each engine before making it a mandatory dependency.

## 4. Manual text editing

Initial manual controls:
- Edit text.
- Add/delete text blocks.
- Change font family and size.
- Change colour.
- Change alignment.
- Save through PIR updates.
- Undo/redo.

Manual text editing should not bypass the canonical IR.

## 5. Prompt-based editing

AI editing is intended for:
- Layout.
- Visual style.
- SVG assets.
- PixiJS objects.
- Three.js scenes.
- Animation configurations.
- Other non-text visual refinements.

Text can also be revised through NarrativeLM, but manual text editing remains available.

## 6. No full visual editor

The MVP does not include:
- Drag-and-drop layout manipulation.
- Manual 3D scene editor.
- SVG path/node editor.
- Full animation timeline editor.

## 7. Safety

Sanitise generated markup and enforce allowlists for scene and animation operations. Do not evaluate arbitrary model-generated JavaScript. Define limits for asset size, scene complexity and animation workload.

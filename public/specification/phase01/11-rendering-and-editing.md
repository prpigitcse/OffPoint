# 11 — Rendering and Editing

**Specification release:** 0.1.1  
**Updated:** 22 December 2026  
**Status:** MVP rendering and editing baseline  
**Project:** OffPoint

## 1. Output model

HTML is the only planned presentation output format for the initial release. Rendered HTML is a derived build/output. PIR and its referenced assets remain the canonical source of truth.

## 2. MVP rendering stack

| Responsibility | Technology / representation |
|---|---|
| Presentation structure | HTML |
| Primary styling and design control | Tailwind CSS (application-owned vocabulary + deterministic compilation tooling) |
| Custom styling (where needed) | Scoped CSS |
| Design tokens and theming | Application-owned design-token schema and validated CSS custom properties |
| Application/editor UI | Existing web application stack |
| Vector construction and manipulation | SVG.js |
| Animation | GSAP |
| Mathematical typesetting | MathJax |
| Canonical presentation state | Presentation IR |
| Validated state changes | PAP + Action Engine |

Tailwind CSS complements SVG.js, GSAP, MathJax and necessary custom CSS rather than replacing them. PixiJS is deferred from the MVP. Three.js has been dropped from the current OffPoint direction. Native 2D/3D scene-engine functionality is not a requirement for the initial release. HTML, Tailwind CSS, scoped CSS and SVG may be used for suitable visual effects, including limited pseudo-3D/isometric treatments, where these remain practical and performant.

## 3. Rendering responsibilities

- Convert validated slide and content IR into semantic HTML.
- Consume the **compiled, validated CSS artifact** produced by deterministic style tooling — do not rely on arbitrary runtime-generated class names absent from the compiled stylesheet.
- Resolve application-owned design tokens and validated CSS custom properties (including user-selected optional primary and secondary theme colours).
- Apply scoped custom CSS only where utility classes are insufficient.
- Render mathematical expressions from stored LaTeX source through MathJax.
- Resolve and render structured vector assets through SVG.js (keeping vector geometry, paths, connectors, fills and strokes inside SVGGen's structured vector IR, while Tailwind may style surrounding SVG containers and shared presentation chrome).
- Resolve user-uploaded raster assets in permitted image slots.
- Apply supported GSAP animation specifications targeting stable containers.
- Handle slide navigation and presentation playback.
- Keep renderer behaviour bounded by the capabilities represented in PIR.

### 3.1 Deterministic style tooling pipeline

Neural generation (CanvasMind) and stylesheet compilation are separate responsibilities. Deterministic application tooling:

1. Receives CanvasMind's validated composition proposal.
2. Validates utility classes against the application's supported vocabulary.
3. Validates design-token references and theme values.
4. Resolves utility classes and structured style properties.
5. Prepares the required stylesheet inputs (using a generated class manifest, generated source files, controlled build input or another deterministic method — no specific Tailwind v4 safelisting mechanism is mandated at this stage).
6. Invokes the configured Tailwind compilation process.
7. Validates the resulting CSS artifact and its completeness.
8. Associates the compiled stylesheet with the relevant presentation build.
9. Reports unsupported or invalid styling instructions clearly.

### 3.2 Custom CSS boundaries

Do not attempt to eliminate CSS entirely. Custom CSS remains acceptable for:
- Complex visual effects.
- Custom keyframes where GSAP is not appropriate.
- Specialised renderer requirements.
- CSS features not adequately covered by the approved utility system.
- Carefully scoped component-specific behaviour.

Ordinary layout, spacing, typography, colour, border, radius, shadow and common component styling should prefer Tailwind utility classes and design tokens.

## 4. Manual text editing

Initial manual text controls:
- Edit existing text.
- Add or delete text blocks.
- Change font family and size.
- Change text colour.
- Change text alignment.
- Undo and redo supported operations.

Manual edits must update PIR through the Action Engine and remain independent of Tailwind layout editing. The rendered DOM is not the canonical data store; direct DOM changes must not become the only copy of a user's edits.

## 5. Direct image replacement

### 5.1 Supported workflow

Users can upload PNG, JPEG/JPG or WebP assets and use them to replace images in designated user-replaceable image slots.

The knowledge-document upload is a separate required workflow. An image upload does not satisfy the `.md`/`.txt` knowledge requirement.

### 5.2 Image-slot boundary

A replaceable slot is a stable component wrapper with an asset reference and defined layout bounds. The user may replace the asset but not arbitrarily change the structural component.

Preserve on replacement:
- Component ID.
- Width, height and position.
- Aspect/layout frame.
- Fit mode and clipping configuration.
- Stacking order.
- Animation binding and timeline target.

Use `cover` or `contain`-style fit behaviour and allow cropping only within the frame where supported. Do not stretch an image to arbitrary proportions.

### 5.3 Stable animation container

Tailwind controls base presentation styling; GSAP controls animation behaviour and runtime transitions. GSAP animations must target the stable image-slot wrapper/container, not the replaceable image element or asset identity. When an image is changed, its wrapper and timeline target remain the same. Tailwind styling changes must not unintentionally break animation targets, component identities, clipping, layout bounds or image replacement behaviour. This is an MVP architectural rule, not a deferred enhancement.

## 6. Component categories and editing paths

### User-replaceable image slots

Examples: photographs, product imagery, screenshots, selected illustrations or explicitly replaceable background media. Direct image replacement is allowed within the slot's policy.

### AI-managed structured visuals

Examples: SVGGen diagrams, flowcharts, charts, neural-network diagrams and connected illustrations. These remain structured assets. Modify them through prompt-based AI editing rather than arbitrary image replacement.

### Protected layout/animation components

Examples: containers, clipping masks, overlays, layout frames and animation targets. They are not generic image targets. Changes must use supported controlled operations.

The MVP needs a minimal explicit classification and policy validation. A rich policy editor and advanced per-component permissions are deferred.

## 7. Prompt-based AI editing

Prompt-based editing remains an MVP feature. Tailwind utility classes and design tokens make visual modifications targeted and predictable. Representative prompts include:
- "Make this heading larger and more prominent."
- "Increase the spacing between these sections."
- "Use a two-column layout."
- "Change the card background to the secondary theme colour."
- "Give this section rounded corners and a subtle shadow."
- "Make this slide less visually crowded."

It is used for supported changes to:
- Layout and composition.
- Visual hierarchy, allowlisted Tailwind utility classes, design-token references and style.
- SVGGen diagrams and other structured vector visuals.
- Supported animation behaviour.
- Component appearance and relationships within allowed constraints.
- Text/narrative content when routed to the appropriate model.

The system should inspect existing PIR and propose targeted operations against the affected classes, design tokens or layout properties. Deterministic style tooling validates and recompiles the affected styling output where necessary. It must not regenerate the entire slide, presentation or stylesheet unnecessarily when a local modification is sufficient. Changes are validated and applied through PAP and the Action Engine.

Manual text editing and user-replaceable image slots continue working independently of Tailwind styling. Prompt-based AI editing does not mean arbitrary access to all components. Component role, editability policy and renderer capabilities remain authoritative.

## 8. What the MVP editor is not

The MVP does not include:
- Full drag-and-drop layout editing.
- A manual CSS editor.
- Manual SVG path/node editing.
- Manual 3D object editing.
- Full animation timeline editing.
- A PowerPoint-style master-slide system.
- A component marketplace or theme marketplace.
- Freeform replacement of every generated visual.

## 9. Rendering safety and performance

- Do not evaluate arbitrary model-generated JavaScript or inject arbitrary unvalidated CSS.
- Sanitise generated markup and enforce Tailwind utility-class, custom CSS reference and animation allowlists.
- Ensure all validated utility classes exist in the compiled CSS artifact produced by deterministic style tooling; do not rely on arbitrary runtime-generated class names absent from the compiled stylesheet.
- Validate CSS custom property names and values (including user-selected theme colours).
- Validate SVGGen vector IR before SVG.js rendering.
- Validate image assets before storage and display.
- Restrict external resource references where appropriate.
- Define limits for asset dimensions, animation complexity and slide count.
- Test browser rendering, clipping and animation performance on target hardware.

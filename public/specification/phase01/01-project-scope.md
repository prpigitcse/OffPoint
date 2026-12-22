# 01 — Project Scope

**Specification release:** 0.1.1  
**Updated:** 22 December 2026  
**Status:** Updated review baseline  
**Project:** OffPoint

## 1. Objective

Build an AI-assisted presentation system that transforms user-supplied knowledge and explicit presentation requirements into structured, visually composed and editable HTML presentations.

OffPoint is also a practical research and engineering project focused on specialised neural models, model-specific tokenisation, structured generation, constrained outputs, deterministic orchestration and empirical evaluation.

The initial model-size baseline is approximately 100–200M parameters per model, with gradual empirical scaling planned toward ~300M for **SVGGen** and **NarrativeLM** only after evaluation indicates capacity is the bottleneck. Parameter counts, context length and architecture choices must be validated against task performance, compute requirements and data availability.

## 2. Core product boundary

The MVP generates presentations from knowledge supplied by the user.

- At least one valid Markdown (`.md`) or plain-text (`.txt`) knowledge file is mandatory before generation.
- The natural-language explanation field supplies additional topic context, intent, emphasis and instructions. It does not replace the required knowledge file.
- No external web search, academic search or external knowledge injection is performed in the MVP.
- NarrativeLM may structure, summarise and explain the supplied material, but it must not silently attribute unsupported additions to the source.
- Source references should be retained where practical so users can trace generated content back to the material they supplied.
- User-uploaded presentation images are a separate media-asset input. They do not count as knowledge files and do not replace the mandatory `.md`/`.txt` upload.

The system must not imply that user-supplied information is automatically correct. Source-bounded generation improves traceability; it does not establish truth.

## 3. Three specialised neural models

### NarrativeLM — narrative and content

Interprets the bounded knowledge context and explicit presentation requirements. It produces a coherent slide sequence, titles, explanations, summaries, content blocks, mathematical source and speaker notes where requested. It can identify ambiguity, gaps and apparent contradictions in the supplied material.

### CanvasMind — visual composition

Transforms structured slide content and design constraints into component layouts, visual hierarchy, dimensions, responsive behaviour and supported animation specifications. It uses **Tailwind CSS** utility classes and application-owned design tokens as its primary styling mechanism, preferring approved utilities and tokens over custom CSS. It does not control the Tailwind build configuration or compilation pipeline, redefine the design-token schema, or introduce arbitrary unvalidated CSS, unsupported utility classes or unrestricted executable application code.

### SVGGen — structured vector graphics

Generates and modifies editable vector representations for diagrams, flowcharts, technical illustrations, icons and simple infographics. It produces structured vector IR that can be validated and rendered/manipulated through SVG.js.

The models do not share a universal input envelope. Each has its own request structure, vocabulary, output structure, tokenizer and adapter. Collaboration occurs through deterministic orchestration and application-level state.

## 4. MVP goals

The first useful release aims to:

- Create and manage multiple presentation projects.
- Collect explicit presentation constraints through dedicated UI controls.
- Collect a natural-language explanation as additional context and instructions.
- Require at least one valid `.md` or `.txt` knowledge file.
- Parse and segment supplied knowledge while preserving source provenance.
- Generate narrative content through NarrativeLM.
- Generate visual compositions through CanvasMind.
- Generate structured vector assets through SVGGen when needed.
- Maintain a canonical Presentation IR.
- Validate model proposals and apply state changes through PAP and the Action Engine.
- Render the presentation as HTML using HTML, Tailwind CSS (primary styling and design control), CSS (custom styling where utility classes are insufficient), SVG.js, GSAP and MathJax.
- Support manual editing of text content.
- Retain prompt-based AI editing for supported visual, layout and animation changes.
- Allow users to upload raster images and replace images only in designated replaceable image slots.
- Maintain project persistence and revision history.

## 5. Presentation constraints

The UI should provide separate structured controls. Candidate fields are:

- Presentation type.
- Target audience.
- Slide count (exact count or target remains an open detail).
- Content depth.
- Design style.
- Theme.
- Optional primary and secondary colour selection (mapped to controlled theme tokens or validated CSS custom properties).
- Visual complexity.
- Animation level.
- Mathematical-content preference.
- Speaker-notes preference.

The UI values are authoritative for explicit constraints. NLP must not infer a conflicting value for a field already selected by the user. The freeform explanation adds context but does not override structured constraints silently.

## 6. User-facing editing boundary

The MVP offers three distinct editing paths:

1. **Manual text editing:** Edit text, add or delete text blocks, and change basic typography properties such as size, family, colour and alignment.
2. **Direct image replacement:** Upload a PNG, JPEG/JPG or WebP image and assign it to an explicitly designated user-replaceable image slot. The slot's component identity, frame, layout and animation binding remain stable.
3. **Prompt-based AI editing:** Request supported changes to layout, composition, visual style, structured vector visuals and animation configuration. The AI proposes targeted changes; validated operations are applied through the Action Engine.

The MVP does not become a full drag-and-drop design suite. Richer component-editability controls and advanced direct manipulation are deferred, but the underlying distinction between replaceable media, AI-managed visuals and protected components is part of the MVP's safety boundary.

## 7. End-to-end MVP workflow

```text
1. Create project
   ├── Select structured presentation constraints
   ├── Enter explanation / intent (additional context)
   ├── Upload at least one required .md or .txt knowledge file
   └── Optionally upload presentation image assets

2. Process inputs
   ├── Validate constraints and required knowledge files
   ├── Parse Markdown / plain text
   ├── Segment content and preserve provenance
   ├── Build bounded knowledge context
   └── Validate and register optional image assets

3. Generate narrative
   ├── Stage A: NarrativeLM proposes compact deck plan (validated before Stage B)
   ├── Stage B: NarrativeLM generates each slide with deck outline, source chunk and prev-slide excerpt
   ├── Adapter validates output
   └── Approved output is mapped to PAP operations

4. Apply narrative state
   ├── Action Engine validates references and constraints
   ├── Applies operations atomically
   └── Updates Presentation IR

5. Generate composition
   ├── CanvasMind reads relevant PIR content and constraints
   ├── Proposes layouts, components and animation specifications
   ├── Requests SVGGen assets only where required
   └── Adapters validate model-specific outputs

6. Apply visual state
   ├── Convert accepted proposals to PAP operations
   ├── Validate and apply through Action Engine
   └── Update Presentation IR and asset references

7. Render and preview
   ├── Deterministic style tooling validates utility classes/tokens and compiles stylesheet artifact
   ├── Render HTML structure with compiled, validated CSS artifact and design tokens
   ├── Apply scoped custom CSS only where utility classes are insufficient
   ├── Render vector assets with SVG.js
   ├── Typeset LaTeX with MathJax
   ├── Apply supported GSAP animations
   └── Produce HTML presentation preview

8. Edit and persist
   ├── Manually edit text
   ├── Replace images in permitted image slots
   ├── Request prompt-based AI edits
   ├── Validate/apply targeted PAP operations
   ├── Save PIR, assets and revision history
   └── Re-render affected presentation parts
```

The sequence expresses dependencies, not a requirement that every independent task run serially. Independent slide-composition or vector-generation tasks may run in parallel where safe.

## 8. Non-goals for the MVP

The MVP is not intended to be:

- A general-purpose research agent or web-search product.
- A full PowerPoint replacement.
- A general-purpose drag-and-drop design editor.
- A general-purpose image-generation platform.
- A coding agent that executes arbitrary generated scripts or arbitrary model-generated CSS.
- A manual CSS editor.
- A separate neural design-token model.
- A component marketplace or theme marketplace.
- A native 3D presentation engine.
- A system that guarantees factual correctness solely because users supplied the source material.
- A PPTX, PDF or video export platform in its first release.

## 9. Product principles

- **Narrow model responsibilities:** Keep each neural model specialised.
- **Model-specific contracts:** Separate schemas, token vocabularies and adapters.
- **Deterministic control:** The application controls task planning, routing and state changes.
- **Structured generation:** Prefer typed proposals over unrestricted code.
- **Source traceability:** Retain source references where practical.
- **Incremental editing:** Change only the affected state where possible.
- **Canonical structured source:** PIR and referenced assets are authoritative; HTML is rendered output.
- **Safe editability:** Direct replacement is restricted to designated image slots; structural and AI-managed visuals use controlled editing paths.
- **MVP discipline:** Implement only what is needed to test the core product and research hypothesis.

## 10. Phase 01 boundary

Phase 01 defines the product and technical baseline. It does not require every subsystem to be implemented or all three models to be fully trained before implementation begins. The model contracts, PIR and PAP should become stable enough for focused vertical-slice experiments before large-scale dataset construction or training.

**Phase 01 approval:** The 0.1.1 baseline is prepared for review. Overall Phase 01 approval remains pending.

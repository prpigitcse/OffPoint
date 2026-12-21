# 01 — Project Scope

**Project:** OffPoint  
**Status:** Provisionally reviewed  
**Document version:** 0.2

## 1. Objective

Build an AI-assisted presentation generation system that transforms user-provided knowledge and explicit presentation requirements into structured, editable HTML presentations.

OffPoint is also a practical research and engineering project focused on:

- Training small, specialised neural models.
- Designing model-specific tokenisers and input/output contracts.
- Structured generation and constrained outputs.
- Mixed-precision training and efficient inference.
- Deterministic orchestration of specialised models.
- Evaluating the quality of individual models and their collaboration.

The initial model-size target is approximately 100–200M parameters per model. This is an experimental target, not a capability guarantee. Final model sizes will depend on architecture experiments, dataset quality and evaluation results.

## 2. Core Product Principle

OffPoint should represent and communicate the knowledge supplied by the user.

For the MVP:

- Knowledge comes only from the user's explanation and uploaded `.md` / `.txt` files.
- At least one valid Markdown (`.md`) or plain-text (`.txt`) knowledge file is mandatory before presentation generation can begin.
- The natural-language explanation is additional context and instructions; it does not replace the required knowledge file.
- OffPoint does not perform external web search or inject external knowledge.
- NarrativeLM may organise, summarise and explain the supplied material.
- NarrativeLM must not silently present unsupported additions as facts from the supplied material.
- Source references should be retained where practical so users can trace generated content back to their material.

## 3. Planned Neural Models

OffPoint uses three specialised neural models with separate responsibilities and independent input/output contracts.

1. **NarrativeLM — Content and narrative**
   - Understands the supplied knowledge context and presentation requirements.
   - Produces the slide sequence, titles, explanations, summaries, equations and speaker notes.
2. **CanvasMind — Visual composition**
   - Converts structured slide content and visual constraints into layouts and visual compositions.
   - Specifies HTML/CSS composition, PixiJS or Three.js scenes, and GSAP animation configurations where required.
   - Can request vector assets from SVGGen.
3. **SVGGen — Vector graphics**
   - Generates and modifies diagrams, flowcharts, illustrations, icons and other editable vector assets.
   - Produces a structured vector representation that the application can validate and render through SVG.js.

The models do not share a universal neural-model request envelope. Each model receives its own narrowly defined request structure and payload through a dedicated adapter. They collaborate through deterministic orchestration and application-level representations.

## 4. MVP Goals

The first release aims to:

- Create and manage multiple presentation projects.
- Accept structured presentation constraints through the UI.
- Accept a natural-language explanation from the user as additional context and instructions (it does not replace the required knowledge file).
- Require at least one valid user-provided Markdown (`.md`) or plain-text (`.txt`) knowledge file before presentation generation can begin.
- Parse and organise supplied knowledge using document parsing and lightweight/classical NLP techniques.
- Generate presentation content using NarrativeLM.
- Generate visual compositions using CanvasMind.
- Generate vector assets using SVGGen when required.
- Maintain a canonical Presentation Intermediate Representation (Presentation IR).
- Apply validated model outputs and edits through the Presentation Action Protocol (PAP) and Action Engine.
- Render presentations as HTML.
- Support manual text editing and prompt-based editing for visual/non-text aspects.
- Save project changes and maintain revision history.

## 5. End-to-End User Workflow

The following is the intended MVP workflow, from the user's first input through to the generated HTML presentation.

```text
OffPoint
│
├── 1. User creates a presentation project
│   ├── Selects presentation constraints in the UI
│   │   ├── Presentation type
│   │   ├── Target audience
│   │   ├── Slide count
│   │   ├── Content depth
│   │   ├── Design style and colour theme
│   │   ├── Primary and secondary colour selector (optional)
│   │   ├── Visual complexity and animation level
│   │   └── Mathematical content and speaker-note preferences
│   ├── Enters a natural-language explanation (additional context and instructions)
│   │   ├── Topic and intended message
│   │   ├── Concepts to cover
│   │   ├── Desired emphasis
│   │   └── Additional instructions and exclusions
│   └── Uploads required knowledge files (at least one)
│       ├── Markdown (.md)
│       └── Plain text (.txt)
│
├── 2. Input processing
│   ├── Validate UI constraints and user input
│   ├── Confirm at least one valid knowledge file is uploaded
│   ├── Validate uploaded file types and sizes
│   ├── Parse Markdown and plain text
│   ├── Preserve headings, sections, paragraphs and supported blocks
│   ├── Normalise and segment the supplied knowledge
│   ├── Retain source document and section/line references
│   └── Build the presentation brief and bounded knowledge context
│
├── 3. Deterministic orchestration
│   ├── Create the generation task plan
│   ├── Determine task dependencies
│   ├── Build a NarrativeLM-specific request
│   └── Validate the request against NarrativeLM's schema
│
├── 4. Narrative generation — NarrativeLM
│   ├── Interpret the supplied knowledge
│   ├── Organise the presentation narrative
│   ├── Plan the slide sequence
│   ├── Generate slide titles and content blocks
│   ├── Generate equations and speaker notes when requested
│   ├── Attach source references where available
│   └── Return NarrativeLM's structured output
│
├── 5. Content validation and application update
│   ├── Validate NarrativeLM output structure
│   ├── Check required fields, IDs and references
│   ├── Convert accepted output into approved PAP operations
│   ├── Apply operations through the Action Engine
│   └── Update the Presentation IR
│
├── 6. Visual composition — CanvasMind
│   ├── Read the relevant slide content from the application state
│   ├── Build a CanvasMind-specific request
│   ├── Generate layout and component composition
│   ├── Specify positions, dimensions and visual hierarchy
│   ├── Specify scenes and animations when required
│   ├── Request SVG assets when required
│   └── Return CanvasMind's structured composition output
│
├── 7. Vector generation — SVGGen (only when required)
│   ├── Receive a focused vector-generation request
│   ├── Generate or modify structured vector IR
│   ├── Validate vector elements and references
│   ├── Convert accepted output into approved application updates
│   └── Store the generated asset and attach it to the presentation
│
├── 8. Composition validation and application update
│   ├── Validate CanvasMind output
│   ├── Validate component references and bounds
│   ├── Apply accepted composition and asset updates through PAP
│   └── Update the Presentation IR
│
├── 9. HTML rendering
│   ├── Read the validated Presentation IR
│   ├── Render slide structure and text using HTML/CSS
│   ├── Render LaTeX using MathJax
│   ├── Render vector assets using SVG
│   ├── Mount PixiJS / Three.js scenes when present
│   ├── Apply GSAP animations when present
│   └── Produce the HTML presentation
│
└── 10. Preview, editing and persistence
    ├── User previews the presentation
    ├── User can manually edit text
    ├── User can request AI-driven visual changes
    ├── Changes pass through validation and the Action Engine
    ├── Presentation IR and assets are saved
    ├── Revision history is updated
    └── HTML is rendered again after accepted changes
```

### 5.1 Workflow Notes

- The workflow is a logical dependency sequence, not a requirement that every task run serially.
- Independent slide-composition tasks may execute in parallel after their content is available.
- Independent SVG-generation tasks may execute in parallel.
- SVGGen is invoked only when a slide or visual composition requires vector assets.
- The orchestrator decides which model to invoke based on explicit task types and dependencies.
- Model outputs are proposals. They must be validated before they can modify application state.
- The Action Engine is the controlled path for applying changes to the Presentation IR.
- A targeted edit should update only the affected content, composition or asset where practical, rather than regenerate the whole presentation.

## 6. Simplified System Workflow

The following view shows the major stages without the detailed sub-steps.

```text
USER
 │
 v
PRESENTATION UI
 ├── Structured constraints
 ├── Natural-language explanation
 └── Required knowledge files (MD / TXT)
 │
 v
INPUT PROCESSING
 ├── Validation
 ├── Document parsing
 ├── Classical NLP / segmentation
 └── Knowledge context preparation
 │
 v
DETERMINISTIC ORCHESTRATOR
 │
 ├──────────────────────────────┐
 │                              │
 v                              │
NARRATIVELM                     │
 ├──> Structured content        │
 │                              │
 v                              │
CONTENT VALIDATION              │
 │                              │
 v                              │
PRESENTATION IR                 │
 │                              │
 v                              │
CANVASMIND <────────────────────┘
 ├──> Composition output
 │
 ├──> Optional SVGGen requests
 │    │
 │    v
 │   SVGGEN
 │    │
 │    └──> Vector IR / assets
 │
 v
COMPOSITION VALIDATION
 │
 v
PAP + ACTION ENGINE
 │
 v
UPDATED PRESENTATION IR
 │
 v
HTML RENDERER
 ├──> HTML / CSS
 ├──> MathJax
 ├──> SVG
 ├──> PixiJS / Three.js (when required)
 └──> GSAP (when required)
 │
 v
HTML PRESENTATION
 │
 v
PREVIEW + EDITING + VERSION HISTORY
```

The first diagram describes the detailed user journey. This second diagram is the compact system-level view. The exact placement of validation and IR updates will be finalised in the dedicated architecture, model-contract, Presentation IR and orchestration specifications.

## 7. Non-Goals

The MVP is not intended to be:

- A general-purpose research agent.
- A web search or knowledge discovery product.
- A full PowerPoint replacement.
- A drag-and-drop design suite.
- A general-purpose coding agent.
- A general-purpose image-generation platform.
- A system that guarantees factual correctness merely because knowledge was user supplied.
- A platform that exports PPTX or PDF in its first release.

## 8. Product Principles

- **Narrow model responsibilities:** Each neural model performs a specialised set of tasks.
- **Strict model-specific contracts:** Each model has its own request and response structures, vocabulary and tokenizer.
- **Deterministic orchestration:** The application, not the models, controls routing, dependencies and execution.
- **Structured generation:** Models produce validated structured representations rather than unrestricted executable code.
- **Source traceability:** Generated content should retain references to supplied knowledge where practical.
- **Incremental editing:** Modify affected presentation elements instead of regenerating everything unnecessarily.
- **Canonical structured source:** Presentation IR and its assets are the source of truth; HTML is a rendered output.
- **MVP simplicity:** Implement only the capabilities needed for the first useful release, while avoiding decisions that unnecessarily block future expansion.

## 9. Phase 01 Boundary

Phase 01 is the architecture and specification phase. Its purpose is to define and review the scope, system architecture, model responsibilities, model-specific contracts, Presentation IR, action protocol, input processing, rendering, persistence, training and evaluation strategy.

Phase 01 does not itself require implementation of all these components or training of the three models. Implementation and experiments should begin after the relevant specifications are reviewed and approved.

**Current approval status:** Provisionally reviewed.

# 06 — Neural Model Specifications

**Status:** Proposed responsibilities
**Project:** OffPoint

## 1. NarrativeLM

### Mission

Transform user-provided knowledge and explicit presentation requirements into a coherent presentation narrative and structured content.

### Responsibilities

- Identify concepts and subtopics.
- Organise a logical narrative.
- Propose slide sequence and titles.
- Generate explanations and summaries.
- Condense or expand supplied material.
- Generate speaker notes.
- Generate LaTeX source for mathematical expressions.
- Preserve source references where provided.
- Identify gaps, ambiguity and conflicting statements in the supplied knowledge.

### Non-responsibilities

- Web search.
- External knowledge ingestion.
- HTML/CSS generation.
- SVG path construction.
- PixiJS or Three.js scene generation.
- DOM manipulation.
- Project persistence.

### Design considerations

NarrativeLM should receive focused knowledge context rather than an unbounded dump of every uploaded file. It should distinguish source-derived content from connective explanation.

## 2. CanvasMind

### Mission

Translate structured slide content and visual constraints into a visual composition.

### Responsibilities

- Select layout patterns.
- Establish visual hierarchy.
- Define component positions and dimensions.
- Specify HTML/CSS-oriented composition.
- Specify PixiJS 2D scenes when needed.
- Specify Three.js 3D scenes when needed.
- Configure GSAP animation behaviour.
- Request SVG assets from SVGGen.
- Propose targeted layout and visual modifications.

### Non-responsibilities

- Authoritative factual research.
- Rewriting the entire narrative without request.
- Direct DOM execution.
- Unrestricted arbitrary code execution.
- Persistent project storage.

## 3. SVGGen

### Mission

Generate and modify editable vector graphics through a structured vector representation.

### Responsibilities

- Diagrams.
- Flowcharts.
- Technical illustrations.
- Icons and simple infographic elements.
- Vector shapes, paths, connectors and labels.
- Grouping and styling.
- Targeted vector modification operations.

### Non-responsibilities

- Full slide composition.
- Presentation narrative.
- HTML page generation.
- 3D scene generation.
- Arbitrary script execution.

### Vector IR

SVGGen should produce structured vector IR rather than relying exclusively on raw SVG strings. SVG.js acts as the execution/manipulation adapter.

## 4. Model size

Approximately 100–200M parameters per model is an initial research target. Final parameter counts must follow empirical experiments. A smaller model with a narrow, reliable task may be preferable to a larger model with weakly defined responsibilities.

## 5. Model collaboration

Models collaborate through deterministic orchestration and application-level representations. They do not directly exchange free-form conversational messages.

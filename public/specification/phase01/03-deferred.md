# 03 — Deferred Features

**Specification release:** 0.1.1  
**Updated:** 21 December 2026  
**Status:** Deliberately outside the MVP  
**Project:** OffPoint

The features below are intentionally excluded from the first implementation. Deferral does not imply permanent rejection. The core MVP must not depend on these capabilities.

## 1. External knowledge acquisition

- External web search and browsing.
- Academic paper search and ingestion.
- External documentation retrieval.
- Combined user-document and external-research mode.
- Automated fact checking against external sources.
- Evidence ranking and cross-source reconciliation.

## 2. Additional knowledge document formats

- PDF and scanned PDF.
- DOCX and ODT.
- PPTX.
- HTML and EPUB.
- Image-based documents and OCR.
- Complex page-layout reconstruction.
- Extraction of embedded figures and diagrams from documents.

The mandatory `.md`/`.txt` source workflow remains the MVP baseline.

## 3. Advanced knowledge processing

- Persistent vector database.
- Embedding-based semantic retrieval as a required ingestion component.
- Knowledge graph construction.
- Advanced cross-document contradiction detection.
- Automated claim verification.
- Shared long-term knowledge libraries across projects.

The MVP may use structural and keyword-based retrieval. More advanced retrieval should be added only when evaluation shows a clear need.

## 4. Advanced image and component editing

The MVP includes designated user-replaceable image slots, a basic component-editability boundary and prompt-based AI editing. The following richer capabilities are deferred:

- Comprehensive per-component edit-policy configuration UI.
- User-defined component roles and custom permission profiles.
- Arbitrary replacement of AI-managed diagrams or protected components with uploaded images.
- Advanced image masking, compositing and layer editing.
- Advanced crop/transform controls beyond the basic slot frame.
- Rich asset variants, responsive art direction and automatic focal-point analysis.
- Direct manual editing of structured SVG nodes and paths.
- Full drag-and-drop component-level editing.

The agreed safety principles remain: replacement is restricted to designated slots, component identity and layout remain stable, and animations target stable containers rather than replaceable asset nodes.

## 5. Advanced presentation editing and runtime

- Full slide drag-and-drop editor.
- Manual SVG node/path editor.
- Manual 3D object editor.
- Full animation timeline editor.
- PowerPoint-like master slide editor.
- Real-time multi-user collaboration.
- Native PixiJS scene runtime.
- Advanced real-time 2D/3D scene authoring.

PixiJS is deferred for possible later evaluation. Three.js has been dropped from the current OffPoint direction and is not part of the deferred-feature backlog. No native 3D engine is required to meet the current MVP objective.

## 6. Output and distribution

- PPTX export.
- PDF export.
- Video export.
- Hosted presentation publishing and public sharing.
- Collaborative review and commenting.

## 7. Model expansion

- Fourth neural planning model.
- Dedicated neural research agent.
- General-purpose image-generation model.
- General-purpose code-generation model.
- Unconstrained multi-agent debate loops.
- Autonomous external tool use by the models.

## 8. Infrastructure and optimisation

- Distributed multi-GPU training orchestration beyond the initial experimental setup.
- Large-scale model serving and autoscaling.
- Multi-region project storage.
- Advanced caching and CDN strategy.
- Full offline-first synchronisation, unless required by MVP validation.

## 9. Promotion criteria

A deferred feature should move into a later scope only when:

1. A clear user or research need is demonstrated.
2. The benefit justifies implementation and maintenance cost.
3. The core MVP contracts are stable enough to extend safely.
4. Security, privacy and licensing implications are understood.
5. A measurable acceptance and evaluation plan exists.
6. The feature does not destabilise existing projects or invalidate stored PIR without a migration path.

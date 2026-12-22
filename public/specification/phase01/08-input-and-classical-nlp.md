# 08 — User Input, Document Parsing and Classical NLP

**Specification release:** 0.1.1  
**Updated:** 21 December 2026  
**Status:** Proposed MVP implementation design  
**Project:** OffPoint

## 1. Input channels

OffPoint has three distinct input channels. They must not be conflated.

### 1.1 Structured presentation constraints

The UI collects explicit values such as presentation type, audience, slide count, content depth, style, theme, optional primary/secondary colours, visual complexity, animation level, mathematical-content preference and speaker-note preference.

These values are authoritative for their respective fields. Classical NLP should not attempt to rediscover a value already explicitly selected in the UI.

### 1.2 Natural-language explanation

The explanation field captures the topic, intended outcome, context, emphasis, exclusions and additional instructions. It is supplemental to the required knowledge files.

### 1.3 Required knowledge files

At least one `.md` or `.txt` file must be uploaded before generation can proceed. Supported MVP types are Markdown and plain text. External search is disabled.

### 1.4 Optional presentation image assets

Users may separately upload raster images for the presentation editor. Initial allowed formats are PNG, JPEG/JPG and WebP. These files are media assets, not knowledge documents. Do not count them toward the mandatory knowledge-file requirement and do not parse them as text content.

## 2. Markdown parsing

Use a mature Markdown parser rather than attempting to reproduce the Markdown specification with regular expressions.

The parser should preserve or expose:
- Heading hierarchy and section boundaries.
- Paragraphs.
- Ordered and unordered lists.
- Tables where supported by the parser.
- Blockquotes.
- Fenced code blocks and language labels.
- Inline code.
- Inline and block LaTeX source where supported by the chosen syntax.
- Source line ranges where available.

The original Markdown file remains unchanged. Parsed structures are derived data.

## 3. Plain-text parsing

TXT handling should:
- Validate or detect supported text encoding.
- Normalise line endings without losing a source mapping.
- Preserve original text.
- Detect paragraph boundaries using conservative rules.
- Retain source line ranges.
- Surface decoding or parsing errors clearly.

## 4. Classical NLP

Use classical NLP only where it improves a measurable part of the pipeline. Candidate techniques:
- Sentence segmentation.
- Rule-based heading and section interpretation.
- TF-IDF term weighting or keyword extraction.
- RAKE or similar key-phrase extraction.
- Lightweight named-entity recognition if justified.
- TF-IDF cosine similarity for basic retrieval.
- Rule-based normalisation of user instructions that are not already captured by UI fields.

Do not add a complex pipeline merely to make the architecture appear sophisticated. Document structure, explicit UI values and deterministic rules may be sufficient for many MVP tasks.

## 5. Segmentation and provenance

A derived knowledge unit should retain enough information to trace it to the source.

Illustrative record:

```json
{
  "chunk_id": "chunk-001",
  "source_document_id": "doc-001",
  "filename": "neural_networks.md",
  "heading_path": ["Chapter 4", "Backpropagation", "Chain Rule"],
  "line_start": 42,
  "line_end": 57,
  "content_type": "paragraph",
  "text": "..."
}
```

Candidate provenance fields include source document ID, original filename, heading path, line range, content type, chunk ID and stable original-text reference.

## 6. Context preparation and per-slide partitioning

Do not send every uploaded file in full to NarrativeLM. Under the initial **1024-token context** baseline, NarrativeLM generates **slide-wise**, so the supplied `.md`/`.txt` source is divided **deterministically or through classical NLP** across/per slides.

Initial approach:
1. Parse and segment the files into ordered sections/chunks with provenance.
2. Build a structural document/section index.
3. Partition source chunks across slides deterministically or via classical NLP (merging tiny sections and splitting oversized chunks to stay within a per-slide token budget).
4. Construct a bounded per-slide knowledge payload alongside a **fixed max-length excerpt** from the previous slide for local continuity (and an optional compact deck outline to prevent global drift or repetition).
5. Keep source references attached to each slide's assigned chunk.
6. Report when the available supplied context appears insufficient, and explicitly define how requested `slide_count` reconciles with chunk count.

Begin with structural and keyword-based partitioning. Add embeddings and vector retrieval only if evaluation demonstrates that the simpler approach is inadequate. If evaluation later shows repetition or unnecessary content due to context limits, NarrativeLM's context may be extended to **2048 tokens**.

## 7. Trust boundary and prompt injection

Uploaded knowledge and explanation content are untrusted input. Clearly separate source content from application instructions, UI constraints and model-specific system instructions. Uploaded text cannot grant permissions, override renderer policy or request arbitrary code execution. Do not execute content from uploaded files.

## 8. Image asset validation

The media pipeline should:
- Allow only the configured raster MIME types and extensions.
- Verify file signatures/content rather than trusting filename extensions alone.
- Decode the image before accepting it.
- Enforce configurable file-size and pixel-dimension limits.
- Normalise or safely preserve metadata as needed.
- Use safe generated storage names rather than trusting user filenames.
- Detect duplicate content where useful.
- Reject unsupported, corrupt or suspicious files with clear errors.

User-uploaded SVG is excluded from the initial baseline because of active-content and external-reference risks and because SVGGen already owns structured vector generation.

## 9. Open configuration values

The following require measurement and product review:
- Maximum knowledge-file size and count.
- Maximum image-file size and dimensions.
- Supported encodings.
- Total context budget per model (1024 tokens initial baseline; conditional 2048 fallback for NarrativeLM).
- Fixed max-length limit for the previous-slide continuity excerpt.
- Chunk merge/split thresholds and `slide_count`-to-chunk reconciliation policy.
- Retrieval thresholds and section-selection policy.
- Duplicate detection behaviour.
- Asset retention and deletion policy.

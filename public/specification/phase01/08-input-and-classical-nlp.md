# 08 — User Input, Document Parsing and Classical NLP

**Status:** Proposed MVP design
**Project:** OffPoint

## 1. Input interface

The UI separates explicit constraints from natural-language intent.

Potential structured fields:
- Presentation type.
- Audience.
- Slide count.
- Content depth.
- Design style.
- Colour theme.
- Visual complexity.
- Animation level.
- Mathematical content preference.
- Speaker notes preference.

A single explanation text area captures the user's purpose and additional requirements.

The UI values are authoritative for explicit constraints. NLP should not infer a slide count that the user already selected.

## 2. Knowledge source

MVP supports user-provided knowledge only:
- Uploaded Markdown files.
- Uploaded plain text files.
- User's explanation field.

External search is disabled in the MVP.

## 3. Parsing

Markdown parser responsibilities:
- Preserve heading hierarchy.
- Identify paragraphs.
- Identify ordered and unordered lists.
- Identify fenced code blocks.
- Identify blockquotes.
- Identify tables where supported.
- Preserve inline and block LaTeX text as source text.
- Retain source line ranges where possible.

TXT parser responsibilities:
- Validate encoding.
- Normalise line endings.
- Detect paragraph boundaries.
- Preserve original text.
- Retain line ranges.

Use a mature Markdown parser rather than trying to recreate the Markdown specification with regular expressions.

## 4. Classical NLP

Use classical NLP only where it adds value. Candidate techniques:
- Sentence segmentation.
- Rule-based section and heading parsing.
- TF-IDF keyword extraction.
- RAKE or similar phrase extraction.
- Named-entity recognition using a lightweight library/model if justified.
- TF-IDF cosine similarity for basic retrieval.
- Rule-based intent and constraint normalisation.

Do not add a complex NLP pipeline merely to make the architecture look sophisticated. Structured UI values, Markdown structure and simple deterministic rules should handle many tasks.

## 5. Segmentation and provenance

Each derived knowledge unit should retain:
- Source document ID.
- Original filename.
- Section/heading path.
- Line range, where available.
- Original text or stable reference to it.
- Content type.
- Derived chunk ID.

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

## 6. Context preparation

The ingestion pipeline should not automatically send all uploaded content to NarrativeLM.

Initial strategy:
- Parse and segment files.
- Build a document/section index.
- Select relevant sections for the presentation topic.
- Construct a bounded knowledge payload.
- Preserve references to the original sections.

Begin with structural and keyword-based selection. Add embeddings/vector retrieval only if evaluation demonstrates that simpler retrieval is insufficient.

## 7. Trust boundary

Uploaded content is untrusted data, not system instructions. Keep it clearly separated from application instructions and model constraints. Do not execute embedded content.

## 8. File handling

Proposed controls:
- Configurable maximum file size.
- Configurable maximum number of files.
- Allowed extensions and MIME/content validation.
- Encoding error handling.
- Duplicate detection.
- Clear parse errors.
- Safe filename handling.

Exact limits remain open.

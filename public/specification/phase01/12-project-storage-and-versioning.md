# 12 — Project Storage and Versioning

**Specification release:** 0.1.1  
**Updated:** 21 December 2026  
**Status:** Proposed persistence design  
**Project:** OffPoint

## 1. Project management

The MVP should support:
- Create and open projects.
- Rename and duplicate projects.
- Archive or delete projects.
- Search projects.
- List recent projects.

Each project owns its presentation state, source documents, assets, revision history and relevant generation metadata.

## 2. Canonical project state

Canonical state includes:
- Project metadata and presentation constraints.
- Presentation IR.
- Original uploaded knowledge files.
- Derived document/section index where needed.
- User-uploaded image assets.
- SVGGen structured vector assets.
- Asset versions and references.
- Model and generation metadata required for reproducibility.
- Revision snapshots and operation history.

Rendered HTML is derived output and must not be the only stored representation of the presentation.

## 3. Conceptual directory structure

```text
projects/
└── neural-networks/
    ├── project.json
    ├── presentation.pir.json
    ├── sources/
    │   ├── neural_networks.md
    │   └── notes.txt
    ├── assets/
    │   ├── images/
    │   └── vectors/
    ├── versions/
    │   ├── v001.snapshot
    │   ├── v002.snapshot
    │   └── history.jsonl
    └── output/
        └── presentation.html
```

This is illustrative, not a committed storage layout.

## 4. Versioning model

Use Git-inspired behaviour without requiring actual Git in the application:
- Automatic saving.
- Complete PIR snapshots at checkpoints.
- Operation history between snapshots.
- Named revisions and notes.
- Restore previous revisions.
- Compare revisions.
- Asset versioning.

A revision must identify the exact asset versions it references. Restoring a previous PIR without restoring or resolving its assets is not a valid restoration.

## 5. Atomic updates

PIR and related asset-reference changes should be committed atomically. A failed image replacement or AI edit must not leave the project pointing to a missing asset or partially updated state.

For image replacement, upload and validate the new asset first, then update the slot reference in a transaction. Preserve the prior asset version for undo and history according to the project's retention policy.

## 6. Autosave and recovery

Define:
- Autosave triggers and debounce behaviour.
- Snapshot frequency and history compaction.
- Recovery after process termination or machine failure.
- Conflict handling for concurrent sessions if supported.
- Backup and restore strategy.

These values should be decided through product and implementation testing.

## 7. Storage architecture — open decision

Possible approaches include:
- Local-first filesystem storage.
- Server-backed database plus object storage.
- A hybrid architecture.

Do not select a storage system solely because it is familiar. Evaluate project size, asset handling, user access, deployment cost, backup requirements and future collaboration needs.

## 8. Open questions

- Local-first or server-backed MVP?
- Which database stores metadata and revision events?
- Where are uploaded assets stored?
- Maximum project and asset storage limits?
- Snapshot frequency and history retention?
- Autosave debounce and concurrent-edit policy?
- Backup, recovery and deletion semantics?
- How are orphaned asset versions garbage-collected without breaking history?

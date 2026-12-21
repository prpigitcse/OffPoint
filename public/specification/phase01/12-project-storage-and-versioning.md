# 12 — Project Storage and Versioning

**Status:** Proposed
**Project:** OffPoint

## 1. Project management

Support:
- Create.
- Open.
- Rename.
- Duplicate.
- Archive or delete.
- Recent projects.
- Search projects.

Each project owns its presentation state, assets, source files, history and relevant generation metadata.

## 2. Canonical source

Canonical project state consists of:
- Project metadata.
- Presentation IR.
- Uploaded source documents.
- Asset files and configurations.
- Revision history.

Generated HTML is reproducible output where practical, not the sole source of truth.

## 3. Suggested directory structure

```text
projects/
└── neural-networks/
    ├── project.json
    ├── presentation.pir.json
    ├── sources/
    │   ├── neural_networks.md
    │   └── notes.txt
    ├── assets/
    │   ├── svg/
    │   ├── images/
    │   └── scenes/
    ├── versions/
    │   ├── v001.snapshot
    │   ├── v002.snapshot
    │   └── history.jsonl
    └── output/
        └── presentation.html
```

## 4. Versioning

Git-inspired behaviour, without requiring actual Git:
- Automatic saves.
- Snapshots.
- Operation history between snapshots.
- Named revisions.
- Revision notes.
- Restore previous revision.
- Compare revisions.
- Asset versioning.

## 5. Snapshot strategy

Store complete PIR snapshots at checkpoints and operation records between snapshots. Snapshot frequency and compaction policy should be measured.

Asset revisions must remain addressable so restoring an old PIR snapshot also restores the correct asset versions.

## 6. Atomic persistence

Use safe write/commit mechanisms. A failed update must not leave a partially written project state. Define recovery behaviour after process or machine failure.

## 7. Open questions

- Local-first storage or server-backed storage?
- Database versus filesystem metadata?
- Maximum project size?
- Snapshot frequency?
- Autosave debounce and conflict handling?
- Backup and recovery policy?

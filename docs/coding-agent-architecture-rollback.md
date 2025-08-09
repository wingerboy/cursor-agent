# Coding Agent Architecture — Rollback & Transactional Edits

## Current Strategy
- Minimal, context-targeted edits (ApplyPatch/Edit) to reduce blast radius
- Pre-commit verification gate; no commit on failing build/tests
- If verification fails: generate targeted fix plan; do not commit partial changes

## Soft Rollback
- Re-apply inverse edit when feasible (keep last edit intent in Scratchpad)
- Discard unstaged changes via `git restore --source :/`-like semantics (conceptual; executed via planned steps)

## Hard Rollback (Git-aware)
- Before first write: record snapshot via `git status/diff`
- On irrecoverable error: hard reset of modified files to last clean state (no commit made)

## Future (Shadow Branch)
- Perform edits on a shadow branch; merge after green verification
- Transactional batch: all-or-nothing apply across files

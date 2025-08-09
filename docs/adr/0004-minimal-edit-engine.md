# ADR 0004 — Minimal, Context-Preserved Edits

Context: Large diffs are brittle and risky.
Decision: Prefer minimal ApplyPatch/Edit anchored by nearby context; record EditIntent for rollback.
Consequences: Smaller blast radius; occasional need to rebase when context shifts.

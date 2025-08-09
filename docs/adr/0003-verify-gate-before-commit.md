# ADR 0003 — Verification Gate Before Commit

Context: Prevent committing broken changes.
Decision: Always run build/tests; only commit if green. If hooks mutate files, amend once to include them.
Consequences: Longer cycle in some cases; far fewer broken commits.

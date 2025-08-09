# ADR 0005 — Structured Events for Observability

Context: Need auditable traces and metrics.
Decision: Emit normalized events (plan/step/verify/commit/pr) with consistent fields (ts, id, action, ms, ok, error).
Consequences: Easier debugging and performance profiling.

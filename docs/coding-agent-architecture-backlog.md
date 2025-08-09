# Coding Agent — Targeted Iteration Backlog (Draft)

## M0 — Baseline Hardening (Week 0–1)
- Enforce SafetyGuard uniformly; add path escape checks
- Standardize error taxonomy and mapping to user-facing summaries
- Add flaky-retry policy for read/search tool timeouts

## M1 — Semantic Discovery (Week 1–3)
- Add SearchProvider: embeddings + symbol table + xref (lsif-like)
- Ranking: hybrid (BM25/regex/embedding) with tie-breakers by file locality
- Metrics: top-5 relevant@K ≥ 0.9 on seed repos

## M2 — Reflective Planner (Week 3–5)
- Roles: Planner/Implementer/Reviewer/Tester loop with self-critique
- Constraint solver for tool ordering; detect write-write conflicts ahead of time
- Metrics: fewer edit iterations per task; plan validity ≥ 95%

## M3 — AST-Aware Edit Engine (Week 5–8)
- Parsers for TS/JS/Py/Java; safe rename/extract; import management
- Invariants: compile safety, idempotent re-run
- Metrics: post-edit compile success rate ≥ 98%

## M4 — Impacted Tests & Build Acceleration (Week 6–9)
- TestSelector based on dependency graph; shard and parallelize
- Cache build artifacts when possible
- Metrics: median verification time ↓ 40%

## M5 — Persistent Memory & Repo Profile (Week 8–10)
- MemoryProvider with repo conventions, hot-spot heatmap, command cheatsheet
- Use profile to bias search/planning
- Metrics: first-try success rate ↑ 20%

## M6 — Observability & Risk Scoring (Week 9–11)
- Event stream → lightweight dashboard; change-risk scoring (size, fanout, churn)
- Surface pre-commit warnings on risky edits

## M7 — Cost/Latency Controller (Week 10–12)
- Multi-model routing; draft→review two-pass; prompt caching
- Metrics: average latency ↓ 30%; quality unchanged

## Acceptance & Evaluation
- Define standard task suite per language; track SR, iterations, latency, regressions
- Red/green gates before merging changes to default agent

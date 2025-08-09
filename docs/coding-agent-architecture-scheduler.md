# Coding Agent Architecture — Execution Scheduler & Backpressure

## Scheduling Model
- Build Plan DAG; group read-only steps into parallel batches
- Sequentialize writes, verification, VCS operations

## Heuristics
- Max parallel reads/searches = min(config cap, CPU heuristic)
- Coalesce multiple reads on same file/path
- Prioritize steps that unblock most dependents (highest fanout first)

## Backpressure & Cancellation
- If any step in a parallel group fails fatally, cancel remaining in group
- On repeated ToolTimeoutError: reduce parallelism for that provider by 50%
- Jitter retry delays to avoid thundering herd

## Time Budgeting
- Track per-task wall clock budget; degrade gracefully (skip optional steps) when low
- Step-level timeouts adapt from historical latency percentiles (future)

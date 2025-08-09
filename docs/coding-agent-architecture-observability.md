# Coding Agent Architecture — Observability & Events

## Event Types
- plan_started / plan_finished
- step_started {id, action}
- step_finished {id, action, ok}
- step_failed {id, action, error}
- verification_started / verification_finished {ok, report}
- commit_created {hash}
- pr_created {url}

## Logging
- Structured JSON log lines with keys: ts, level, event, details
- Human-facing status updates at logical boundaries (brief, skimmable)

## Metrics (future)
- Latency per step/action (p50/p95)
- Success rate by action
- Verification time breakdown (build vs tests)
- Edit churn: lines touched, files touched
- Risk score inputs (size, fanout, churn, history)

## Tracing (future)
- Correlation IDs across steps
- Link tool calls to plan steps

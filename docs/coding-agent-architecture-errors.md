# Coding Agent Architecture — Errors, Retries & Fallbacks

## Error Taxonomy
- PlanningError: failed to produce a valid plan
- SafetyViolationError: tool call violates safety policy (denied command, path escape)
- ToolTimeoutError: adapter call exceeded timeout
- ToolExecutionError: adapter call failed (non-timeout)
- VerificationFailedError: build/tests/static checks failed
- GitOperationError: git status/diff/add/commit failed
- PRCreationError: gh pr create/push failed

## Classification
- Transient: ToolTimeoutError, certain ToolExecutionError (network/temp)
- Persistent: SafetyViolationError, PlanningError, repeated VerificationFailedError

## Retry Policy
- Transient errors: exponential backoff (base 500ms, factor 2, max 3 retries)
- Respect maxMs from config; abort on global timeout
- Do not retry SafetyViolationError

## Idempotency
- Read/search ops are idempotent
- Write/edit ops guarded by minimal-context diffs; avoid duplicate edits
- Git commits only after successful verification; amend once if hooks change files

## Fallbacks
- On VerificationFailedError: extract diagnostics → generate targeted fix plan → re-run
- On PlanningError: reduce scope; re-run discovery with broadened queries
- On ToolTimeoutError: reduce parallelism for affected group; increase timeout within cap

## Reporting
- Each error event includes: category, message, tool, inputs hash, attempt, elapsedMs
- Summary aggregates: last error, attempts, user-facing actionable advice

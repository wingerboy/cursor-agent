# Error Handling Mapping

| ErrorCode | Retry | Action | Log | Surface to user |
|---|---|---|---|---|
| PlanningError | No | Re-run discovery with broadened queries | error | Yes |
| SafetyViolation | No | Abort immediately | fatal | Yes |
| ToolTimeout | Yes (max 3, exp backoff) | Reduce parallelism 50% | warn→error | Partial |
| ToolExecutionError | Once | Inspect message; fallback adapter | error | If persists |
| VerificationFailed | Once via fix-plan | Parse diagnostics; micro-edits | error | Yes |
| GitOperationError | No | Stop; show diff/status | error | Yes |
| PRCreationError | No | Skip PR; return URL if any | warn | Optional |
| ConfigInvalid | No | Abort; request config fix | fatal | Yes |
| PathEscape | No | Abort; sanitize path | fatal | Yes |
| DeniedShell | No | Abort; suggest allowed alternatives | fatal | Yes |
| SchemaValidationFailed | No | Abort; fix payload | error | Yes |

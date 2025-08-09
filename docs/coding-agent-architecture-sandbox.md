# Coding Agent Architecture — Sandbox & Security

## Execution Sandbox
- Allowed tools: Grep/Glob/Read/Write/ApplyPatch/Edit/LS/Delete/Shell/Git/GH (via adapters)
- Denied operations (Shell): long-lived/interactive/background processes; `watch`, `tail -f`, `npm run dev`, `&`, TTY-required flags
- Denied raw commands: `grep`, `find`, `cat`, `ls` (use adapters)
- Network egress: disallowed by policy unless explicitly required by task and whitelisted (no `curl`/`wget` by default)
- Working directory: confined to workspace root; path traversal (`..`) blocked by SafetyGuard

## Secrets & PII
- Do not read/write secrets (keys, tokens, certs). If encountered, redact in outputs/logs
- Do not commit secrets; block commits if diff contains secret-like patterns

## File Safety
- Delete operations: only within workspace; must be explicit paths; denies glob deletions by default
- Overwrites: Write requires prior Read on existing files (to avoid blind overwrite)

## Time & Resource Limits
- Per-call timeout: default 30s, cap 10min
- Parallelism caps: read/search ops at most N concurrent (config)
- Backoff on repeated timeouts

## Audit & Trace
- Every tool call logged with: tool, args hash, timeout, duration, ok/error
- Error reports include sanitized inputs and stack traces where available

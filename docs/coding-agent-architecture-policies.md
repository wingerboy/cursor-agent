# Coding Agent Architecture — Operational Policies

## Execution Policies
- Grep-first discovery; avoid LLM for plain-text search
- Minimal, context-precise edits; prefer small scoped changes
- Verify-before-commit; no commits on red build/tests
- Read/search parallel; writes/build/git sequential
- No long-lived/interactive shell commands

## Tool Selection
- Use adapters for Grep/Glob/Read/Write/Edit/ApplyPatch/LS/Delete/Shell
- Prefer `rg` via Grep tool; avoid raw grep/find/cat/ls

## Commit & PR
- Commit message via heredoc; focus on "why"; 1–2 sentences
- If pre-commit modifies files: stage & amend once
- PR via `gh pr create` with templated body (summary, test plan)

## Safety & Limits
- Default timeout 30s; max 10min; per-step override allowed within cap
- Parallel read/search cap = 8 (default)
- Workspace confinement; deny path traversal

## Output Protocol
- Status updates before batches; concise; next action提示
- End summary：高信号要点、影响、测试结果

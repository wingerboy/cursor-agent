// File: agent/policy/ToolSelector.ts

## Purpose
Map abstract actions to concrete adapters; decide parallel vs sequential execution; set timeouts and resource hints.

## Public API (TypeScript)
```ts
export interface ToolSelector {
  pickAdapter(action: StepAction, inputs: Record<string, any>): keyof ToolAdapters;
  isParallelizable(action: StepAction): boolean;
  timeoutFor(action: StepAction, defaultMs: number): number;
}
```

## Default Rules
- Parallelizable: `grep`, `glob`, `ls`, `read`, `git-status`, `git-diff`, `git-log`
- Sequential: `applyPatch`, `edit`, `write`, `shell`, `git-commit`, `gh`, `verify`

## Adapter Mapping (examples)
- `grep` → `GrepAdapter`
- `glob` → `GlobAdapter`
- `read` → `ReadAdapter`
- `applyPatch` → `ApplyPatchAdapter` (preferred for deterministic diffs)
- `edit` → `EditAdapter` (fallback for simple replacements)
- `shell` → `ShellAdapter` (guarded)
- `git` → `ShellAdapter` with git subcommands
- `gh` → `ShellAdapter` with gh subcommands

## Timeouts
- Read/Search: default
- Verify/Build/Tests: `config.timeouts.maxMs`
- Shell (git/gh): default unless large diff suspected

## Extension Points
- Override per repo/language via configuration
- Provide custom adapters (e.g., AST-aware editor) by name

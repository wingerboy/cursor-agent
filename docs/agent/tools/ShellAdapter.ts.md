// File: agent/tools/ShellAdapter.ts

## Purpose
Run guarded shell commands (non-interactive, non-long-lived).

## Public API (TypeScript)
```ts
export interface ShellResult { code: number; stdout?: string; stderr?: string; truncated?: boolean }
export class ShellAdapter {
  constructor(deps: { tool: FunctionsShell; safety: SafetyGuard; logger: Logger });
  run(args: { command: string; workingDirectory?: string; timeout?: number; description?: string }): Promise<ShellResult>;
}
```

## Behavior
- Denies interactive/long-lived commands; clamps timeout
- Quotes paths with spaces; redacts secrets in logs

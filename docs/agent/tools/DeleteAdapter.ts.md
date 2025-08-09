// File: agent/tools/DeleteAdapter.ts

## Purpose
Delete file safely.

## Public API (TypeScript)
```ts
export class DeleteAdapter {
  constructor(deps: { tool: FunctionsDelete; safety: SafetyGuard; logger: Logger });
  remove(path: string, timeoutMs?: number): Promise<{ ok: boolean }>;
}
```

## Behavior
- Denies glob deletions by default; explicit path required
- Confined to workspace

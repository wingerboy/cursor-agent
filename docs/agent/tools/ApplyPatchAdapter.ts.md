// File: agent/tools/ApplyPatchAdapter.ts

## Purpose
Apply minimal context-preserving edits via V4A diff.

## Public API (TypeScript)
```ts
export class ApplyPatchAdapter {
  constructor(deps: { tool: FunctionsApplyPatch; logger: Logger; safety: SafetyGuard });
  apply(filePath: string, patch: string, timeoutMs?: number): Promise<{ ok: boolean; changed?: number }>;
}
```

## Behavior
- Requires pre-read to anchor contexts; fails if anchors not found
- Reports lines changed when available

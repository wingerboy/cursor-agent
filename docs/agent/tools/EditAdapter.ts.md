// File: agent/tools/EditAdapter.ts

## Purpose
Fallback textual edit tool with minimal context.

## Public API (TypeScript)
```ts
export class EditAdapter {
  constructor(deps: { tool: FunctionsEdit; logger: Logger; safety: SafetyGuard });
  edit(targetFile: string, instruction: string, codeEdit: string, timeoutMs?: number): Promise<{ ok: boolean }>;
}
```

## Behavior
- Sends precise code spans with `// ... existing code ...` delimiters
- Avoids large-span churn; prefer ApplyPatch when possible

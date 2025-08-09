// File: agent/tools/WriteAdapter.ts

## Purpose
Write file contents safely.

## Public API (TypeScript)
```ts
export class WriteAdapter {
  constructor(deps: { tool: FunctionsWrite; read: ReadAdapter; logger: Logger; safety: SafetyGuard });
  write(path: string, contents: string, timeoutMs?: number): Promise<{ ok: boolean }>;
}
```

## Behavior
- If target exists, requires prior `Read` snapshot in Scratchpad to avoid blind overwrite
- Enforces workspace path; denies directory traversal

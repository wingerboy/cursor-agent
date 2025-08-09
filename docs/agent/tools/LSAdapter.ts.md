// File: agent/tools/LSAdapter.ts

## Purpose
List directory contents via adapter.

## Public API (TypeScript)
```ts
export class LSAdapter {
  constructor(deps: { tool: FunctionsLS; logger: Logger });
  list(path: string, ignore?: string[], timeoutMs?: number): Promise<string[]>;
}
```

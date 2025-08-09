// File: agent/tools/GlobAdapter.ts

## Purpose
File discovery by pattern.

## Public API (TypeScript)
```ts
export interface GlobOptions { targetDirectory?: string; }
export class GlobAdapter {
  constructor(deps: { tool: FunctionsGlob; logger: Logger });
  find(globPattern: string, opts?: GlobOptions, timeoutMs?: number): Promise<string[]>;
}
```

## Behavior
- Delegates to host Glob tool; returns paths sorted by mtime

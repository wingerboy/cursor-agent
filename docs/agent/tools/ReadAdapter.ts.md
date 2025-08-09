// File: agent/tools/ReadAdapter.ts

## Purpose
Read file with optional slicing.

## Public API (TypeScript)
```ts
export class ReadAdapter {
  constructor(deps: { tool: FunctionsRead; logger: Logger });
  read(path: string, offset?: number, limit?: number, timeoutMs?: number): Promise<{ content: string }>;
}
```

## Behavior
- Returns full content unless offset/limit provided
- Logs "File is empty." as empty string

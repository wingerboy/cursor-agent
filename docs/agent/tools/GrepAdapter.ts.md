// File: agent/tools/GrepAdapter.ts

## Purpose
Regex search across workspace using ripgrep via adapter.

## Public API (TypeScript)
```ts
export interface GrepOptions {
  path?: string; glob?: string; outputMode?: "content"|"files_with_matches"|"count";
  before?: number; after?: number; context?: number; caseInsensitive?: boolean;
  type?: string; headLimit?: number; multiline?: boolean;
}
export interface GrepMatch { file: string; line: number; text: string; isContext?: boolean; }
export interface GrepResult { matches: GrepMatch[]; truncated?: boolean; }
export class GrepAdapter {
  constructor(deps: { tool: FunctionsGrep; logger: Logger });
  search(pattern: string, opts?: GrepOptions, timeoutMs?: number): Promise<GrepResult>;
}
```

## Behavior
- Delegates to host Grep tool; never calls raw `grep`
- Maps opts to tool parameters; normalizes output into `GrepResult`
- Enforces timeouts; logs head-limit truncation

## Constraints
- Pattern must respect ripgrep escaping rules; multiline disabled by default
- Large outputs should set `headLimit`

// File: agent/memory/Scratchpad.ts

## Purpose
Ephemeral per-run memory for findings, reads, decisions, and edit intents.

## Public API (TypeScript)
```ts
export interface EditIntent { file: string; contextBefore?: string; contextAfter?: string }
export class Scratchpad {
  searchFindings: Array<{ path: string; snippet?: string }> = [];
  readSnapshots: Array<{ path: string; content: string; range?: [number,number] }> = [];
  decisions: string[] = [];
  editIntents: EditIntent[] = [];

  addFinding(f: {path: string; snippet?: string}): void;
  addReadSnapshot(r: {path: string; content: string; range?: [number,number]}): void;
  recordDecision(text: string): void;
  recordEditIntent(intent: EditIntent): void;
  lastEditIntents(n: number): EditIntent[];
}
```

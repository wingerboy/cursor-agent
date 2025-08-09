```ts
export class Scratchpad {
  searchFindings = [] as Array<{ path: string; snippet?: string }>
  readSnapshots = [] as Array<{ path: string; content: string; range?: [number,number] }>
  decisions = [] as string[]
  editIntents = [] as Array<{ file: string; contextBefore?: string; contextAfter?: string }>

  addFinding(f: {path: string; snippet?: string}){ this.searchFindings.push(f); }
  addReadSnapshot(r: {path: string; content: string; range?: [number,number]}){ this.readSnapshots.push(r); }
  recordDecision(text: string){ this.decisions.push(text); }
  recordEditIntent(intent: { file: string; contextBefore?: string; contextAfter?: string }){ this.editIntents.push(intent); }
  lastEditIntents(n: number){ return this.editIntents.slice(-n); }
}
```
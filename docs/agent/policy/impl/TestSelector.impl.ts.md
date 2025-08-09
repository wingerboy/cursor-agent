```ts
export class TestSelector {
  constructor(private deps: { graph?: any; coverage?: any }) {}
  async selectImpacted(filesChanged: string[], ctx: any): Promise<string[]> {
    const set = new Set<string>();
    for (const f of filesChanged) {
      set.add(f);
      if (this.deps.graph) for (const r of this.reverseReachable(f, 2)) set.add(r);
      for (const t of this.testsInSameDir(f)) set.add(t);
      if (this.deps.coverage) for (const t of (this.deps.coverage[f] ?? [])) set.add(t);
    }
    return Array.from(set).filter(x => /test|spec/i.test(x));
  }
  private reverseReachable(file: string, depth: number): string[] { return []; }
  private testsInSameDir(file: string): string[] { return []; }
}
```
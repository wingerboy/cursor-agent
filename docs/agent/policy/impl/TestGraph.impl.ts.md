```ts
// Build a simple dependency graph for TS/JS by scanning imports
export class TestGraph {
  private reverseDeps = new Map<string, Set<string>>();
  addEdge(from: string, to: string) { if (!this.reverseDeps.has(to)) this.reverseDeps.set(to, new Set()); this.reverseDeps.get(to)!.add(from); }
  fanout(file: string): number { return this.reverseDeps.get(file)?.size ?? 0; }
}

export async function buildGraph(files: Array<{ path: string; content: string }>): Promise<TestGraph> {
  const g = new TestGraph();
  const importRe = /import\s+[^'"\n]*from\s+['\"]([^'\"]+)['\"];?|require\(['\"]([^'\"]+)['\"]\)/g;
  for (const f of files) {
    let m: RegExpExecArray | null;
    while ((m = importRe.exec(f.content))) {
      const spec = (m[1] || m[2]) as string;
      if (spec.startsWith('.')) {
        const to = normalizePath(f.path, spec);
        g.addEdge(f.path, to);
      }
    }
  }
  return g;
}

function normalizePath(from: string, rel: string): string { return from.replace(/\/[^/]*$/, '/') + rel.replace(/^\.\//, ''); }
```
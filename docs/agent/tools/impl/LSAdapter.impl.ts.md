```ts
export class LSAdapter {
  constructor(private deps: { tool: any; logger: any }) {}
  async list(path: string, ignore: string[] = [], timeoutMs?: number) {
    const res = await this.deps.tool({ path, ignore });
    return (res?.results ?? []).map((e: any) => e.path ?? e);
  }
}
```
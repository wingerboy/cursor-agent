```ts
export class GlobAdapter {
  constructor(private deps: { tool: any; logger: any }) {}
  async find(globPattern: string, opts: any = {}, timeoutMs?: number) {
    const res = await this.deps.tool({ glob_pattern: globPattern, target_directory: opts.targetDirectory });
    return res?.results ?? [];
  }
}
```
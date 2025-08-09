```ts
export class GrepAdapter {
  constructor(private deps: { tool: any; logger: any }) {}
  async search(pattern: string, opts: any = {}, timeoutMs?: number) {
    const res = await this.deps.tool({ pattern, path: opts.path, glob: opts.glob, output_mode: opts.outputMode, "-B": opts.before, "-A": opts.after, "-C": opts.context, "-i": opts.caseInsensitive, type: opts.type, head_limit: opts.headLimit, multiline: opts.multiline });
    return { matches: this.normalize(res) };
  }
  private normalize(res: any){ return []; }
}
```
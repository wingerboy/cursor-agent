```ts
export class WriteAdapter {
  constructor(private deps: { tool: any; logger: any; safety: any }) {}
  async write(path: string, contents: string, timeoutMs?: number) {
    if (path.includes('..')) throw Object.assign(new Error('path escape'), { type: 'PathEscape' });
    await this.deps.tool({ path, contents });
    return { ok: true };
  }
}
```
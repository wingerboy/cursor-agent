```ts
export class DeleteAdapter {
  constructor(private deps: { tool: any; logger: any }) {}
  async remove(path: string, timeoutMs?: number) {
    if (!path || path.includes('..')) throw Object.assign(new Error('path escape'), { type: 'PathEscape' });
    await this.deps.tool({ path });
    return { ok: true };
  }
}
```
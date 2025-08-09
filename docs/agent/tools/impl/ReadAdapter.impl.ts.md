```ts
export class ReadAdapter {
  constructor(private deps: { tool: any; logger: any }) {}
  async read(path: string, offset?: number, limit?: number, timeoutMs?: number) {
    const res = await this.deps.tool({ path, offset, limit });
    return { content: res?.content === 'File is empty.' ? '' : (res?.content ?? '') };
  }
}
```
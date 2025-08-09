```ts
export class ApplyPatchAdapter {
  constructor(private deps: { tool: any; logger: any; safety: any }) {}
  async apply(filePath: string, patch: string, timeoutMs?: number) {
    if (filePath.includes('..')) throw Object.assign(new Error('path escape'), { type: 'PathEscape' });
    const res = await this.deps.tool({ file_path: filePath, patch_content: patch });
    return { ok: true, changed: 1 };
  }
}
```
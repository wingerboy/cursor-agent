```ts
export class EditAdapter {
  constructor(private deps: { tool: any; logger: any; safety: any }) {}
  async edit(targetFile: string, instruction: string, codeEdit: string, timeoutMs?: number) {
    if (targetFile.includes('..')) throw Object.assign(new Error('path escape'), { type: 'PathEscape' });
    await this.deps.tool({ target_file: targetFile, instructions: instruction, code_edit: codeEdit });
    return { ok: true };
  }
}
```
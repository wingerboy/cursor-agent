```ts
export class ShellAdapter {
  constructor(private deps: { tool: any; safety: any; logger: any }) {}
  async run(args: { command: string; workingDirectory?: string; timeout?: number; description?: string }) {
    const decision = this.deps.safety.enforce({ name: "shell", args });
    if (!decision.allow) throw Object.assign(new Error(decision.reason), { type: "DeniedShell" });
    const res = await this.deps.tool({ command: args.command, working_directory: args.workingDirectory, timeout: args.timeout, description: args.description });
    return { code: 0, stdout: res?.stdout, stderr: res?.stderr, truncated: false };
  }
}
```
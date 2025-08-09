```ts
export class PRManager {
  constructor(private deps: { shell: any; logger: any }) {}
  async create(title: string, bodyHeredoc: string) {
    const out = await this.deps.shell.run({ command: `gh pr create --title "${title}" --body "${bodyHeredoc}"` });
    const url = (out.stdout ?? '').trim();
    return { url };
  }
}
```
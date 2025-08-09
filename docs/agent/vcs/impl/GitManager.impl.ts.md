```ts
export interface GitStatus { branch: string; staged: string[]; unstaged: string[]; untracked: string[] }

export class GitManager {
  constructor(private deps: { shell: any; logger: any }) {}

  async status(): Promise<GitStatus> {
    const b = await this.deps.shell.run({ command: "git rev-parse --abbrev-ref HEAD" });
    const s = await this.deps.shell.run({ command: "git status --porcelain" });
    const staged: string[] = []; const unstaged: string[] = []; const untracked: string[] = [];
    for (const line of (s.stdout ?? '').split('\n')) {
      if (!line.trim()) continue;
      const code = line.slice(0, 2); const file = line.slice(3).trim();
      if (code[0] !== ' ' && code[0] !== '?') staged.push(file);
      if (code[1] !== ' ' && code[0] !== '?') unstaged.push(file);
      if (code.startsWith('??')) untracked.push(file);
    }
    return { branch: (b.stdout ?? '').trim(), staged, unstaged, untracked };
  }

  async diff(): Promise<string> { const out = await this.deps.shell.run({ command: "git diff" }); return out.stdout ?? ""; }
  async log(n = 10): Promise<string> { const out = await this.deps.shell.run({ command: `git log -n ${n} --oneline` }); return out.stdout ?? ""; }
  async add(files: string[]): Promise<void> { if (files.length) await this.deps.shell.run({ command: `git add ${files.map(f=>`"${f}"`).join(' ')}` }); }
  async commit(messageHeredoc: string): Promise<void> { await this.deps.shell.run({ command: `git commit -m ${messageHeredoc}` }); }
  async amend(): Promise<void> { await this.deps.shell.run({ command: "git commit --amend --no-edit" }); }
  async ensureBranchTracking(): Promise<{ tracked: boolean; remote?: string }>{
    const out = await this.deps.shell.run({ command: "git rev-parse --abbrev-ref --symbolic-full-name @{u}" });
    const tracked = (out.code === 0) && !!(out.stdout ?? '').trim();
    const remote = (out.stdout ?? '').trim();
    return { tracked, remote };
  }
  async pushIfAllowed(cfg: any): Promise<void> { if (cfg.vcs?.allowPush) await this.deps.shell.run({ command: "git push -u origin HEAD" }); }
}
```
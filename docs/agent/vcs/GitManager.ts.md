// File: agent/vcs/GitManager.ts

## Purpose
Wrap git operations with safety and conventions.

## Public API (TypeScript)
```ts
export interface GitStatus { branch: string; staged: string[]; unstaged: string[]; untracked: string[] }
export class GitManager {
  constructor(deps: { shell: ShellAdapter; logger: Logger });
  status(): Promise<GitStatus>;
  diff(): Promise<string>;
  log(n?: number): Promise<string>;
  add(files: string[]): Promise<void>;
  commit(messageHeredoc: string): Promise<void>; // must be heredoc
  ensureBranchTracking(): Promise<{ tracked: boolean; remote?: string }>;
  pushIfAllowed(cfg: Config): Promise<void>;
}
```

## Behavior
- No config mutation; no push unless `allowPush`
- On pre-commit hook mutations: add + amend once (handled by policy)

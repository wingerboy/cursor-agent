// File: agent/vcs/PRManager.ts

## Purpose
Create PRs and query status via gh.

## Public API (TypeScript)
```ts
export class PRManager {
  constructor(deps: { shell: ShellAdapter; logger: Logger });
  create(title: string, bodyHeredoc: string): Promise<{ url: string }>;
  comments(prNumber: number): Promise<any[]>;
}
```

## Behavior
- Uses `gh pr create` with heredoc body; returns URL

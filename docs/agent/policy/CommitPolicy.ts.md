// File: agent/policy/CommitPolicy.ts

## Purpose
Standardize commit/PR behavior: scope-only commits, heredoc messages, amend on hook changes, PR template.

## Public API (TypeScript)
```ts
export interface CommitPolicy {
  shouldCommit(changes: ChangeSet, report: VerificationReport): boolean;
  buildCommitMessage(context: { why: string; impact: string; verification: string }): string; // heredoc body
  shouldAmendOnHookChange(): boolean; // default true
  buildPRBody(summary: string, testPlan: string): string; // heredoc body
}
```

## Rules
- Only commit if `report.ok === true`
- Message: focus on why (1–2 sentences), then impact and verification method
- If pre-commit hooks modify files: stage and amend once
- PR: include Summary + Test plan; avoid secrets/paths

## Templates
- See `docs/templates/commit-template.md` and `docs/templates/pr-template.md`

## Integration Points
- GitManager calls CommitPolicy for message body (heredoc)
- PRManager calls CommitPolicy for PR body

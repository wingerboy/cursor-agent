// File: agent/core/Reviewer.ts

## Purpose
Self-check, change summary, risk assessment; produce final user-facing recap.

## Public API (TypeScript)
```ts
export interface ChangeSet { files: string[]; linesChanged: number; }
export class Reviewer {
  constructor(deps: { logger: Logger });
  summarize(plan: Plan, results: StepResult[], report: VerificationReport): string;
  changeSet(results: StepResult[]): ChangeSet;
  riskScore(changeSet: ChangeSet, profile?: RepoProfile): number; // 0..1
}
```

## Behavior
- `changeSet`: derive files touched and lines changed from applyPatch/edit results
- `riskScore`: size, fanout, churn, hotspot (if profile provided)
- `summarize`: short bullets focusing on why, impact, verification status

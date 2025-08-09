```ts
export class CommitPolicy {
  shouldCommit(changes: { files: string[]; linesChanged?: number }, report: { ok: boolean }): boolean {
    return report.ok && changes.files.length > 0;
  }
  buildCommitMessage(ctx: { why: string; impact: string; verification: string }): string {
    return `feat: ${ctx.why}\n\nWhy: ${ctx.why}\nImpact: ${ctx.impact}\nVerification: ${ctx.verification}`;
  }
  shouldAmendOnHookChange(): boolean { return true; }
  buildPRBody(summary: string, testPlan: string): string { return `# Summary\n${summary}\n\n## Test plan\n${testPlan}`; }
}
```
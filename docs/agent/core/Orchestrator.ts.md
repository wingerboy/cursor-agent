// File: agent/core/Orchestrator.ts

## Purpose
Task orchestrator: state machine, concurrency, timeout, rollback.

## Public API (TypeScript)
```ts
export class Orchestrator {
  constructor(
    deps: {
      planner: TaskPlanner;
      executor: Executor;
      verifier: Verifier;
      git: GitManager;
      pr?: PRManager;
      safety: SafetyGuard;
      logger: Logger;
      events: EventBus;
    },
    config: Config
  );

  run(task: TaskInput, overrides?: Partial<Config>): Promise<TaskOutput>;
  cancel(reason?: string): void;
}
```

## Key Methods
- `run(task, overrides?)`
  - Input: `TaskInput`, optional config overrides
  - Output: `Promise<TaskOutput>`
  - Emits: `plan_started/finished`, `step_*`, `verification_*`, `commit_created`, `pr_created`
  - Errors surfaced in `TaskOutput.errors`

- `cancel(reason?)`
  - Sets cancellation token; pending steps check token and abort cooperatively

## Internal (Core Flow)
```ts
private async execute(task: TaskInput, cfg: Config): Promise<TaskOutput> {
  this.events.emit("plan_started", {task});
  const plan = await this.deps.planner.makePlan(task);
  this.events.emit("plan_finished", {plan});

  for (const group of plan.parallelGroups ?? []) {
    const res = await this.deps.executor.runGroup(group, cfg, this.token);
    if (res.some(r => r.fatal)) return this.fail("parallel_group_failed", res);
  }

  for (const step of plan.steps.filter(s => !inParallelGroups(s, plan))) {
    const r = await this.deps.executor.runStep(step, cfg, this.token);
    if (r.fatal) return this.fail("step_failed", r);
  }

  const report = await this.deps.verifier.runBuildAndTests(task.projectContext ?? {}, cfg);
  if (!report.ok) {
    const fixPlan = await this.deps.planner.makePlan({ ...task, goal: task.goal + " (fix)" });
    await this.executeFix(fixPlan, cfg);
    const report2 = await this.deps.verifier.runBuildAndTests(task.projectContext ?? {}, cfg);
    if (!report2.ok) return this.fail("verification_failed", report2);
  }

  await this.commitIfNeeded(cfg);
  await this.createPRIfRequested(cfg);
  return this.success();
}
```

## Events
- `plan_started`, `plan_finished`
- `step_started`, `step_finished`, `step_failed`
- `verification_started`, `verification_finished`
- `commit_created`, `pr_created`

## Errors & Failures
- SafetyViolation → immediate abort
- ToolTimeout (transient) → retried by Executor
- VerificationFailed → one fix-plan loop, then surface

## Invariants
- No commit on red verification
- No raw grep/find/cat/ls; adapters only
- No path escape outside workspace

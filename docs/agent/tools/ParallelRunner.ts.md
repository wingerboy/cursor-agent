// File: agent/tools/ParallelRunner.ts

## Purpose
Execute independent tool calls in parallel with caps and cancellation.

## Public API (TypeScript)
```ts
export class ParallelRunner {
  constructor(deps: { logger: Logger; events: EventBus });
  run(steps: PlanStep[], cfg: Config, token: CancellationToken): Promise<StepResult[]>;
}
```

## Behavior
- Partitions steps by provider; caps concurrency (maxReadOps/maxSearchOps)
- Cancels remaining on first fatal error; emits step events

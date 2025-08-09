// File: agent/memory/PlanStore.ts

## Purpose
Hold active Plan DAG and step metadata during execution.

## Public API (TypeScript)
```ts
export class PlanStore {
  constructor(plan: Plan);
  getPlan(): Plan;
  inParallelGroups(step: PlanStep): boolean;
  markResult(stepId: string, result: StepResult): void;
  getOutstanding(): PlanStep[];
}
```

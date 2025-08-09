// File: agent/models/Plan.ts

## Types
```ts
export type StepAction = "grep"|"glob"|"ls"|"read"|"applyPatch"|"edit"|"write"|"shell"|"git"|"gh"|"verify"|"summarize";

export interface PlanStep {
  id: string;
  action: StepAction;
  inputs: Record<string, any>;
  dependencies?: string[];
  timeoutMs?: number;
}

export interface Plan {
  steps: PlanStep[];
  parallelGroups?: PlanStep[][];
}
```

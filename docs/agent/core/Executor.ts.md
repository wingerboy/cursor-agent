// File: agent/core/Executor.ts

## Purpose
Plan runner: parallel reads, sequential writes, retry/backoff, edit intent recording.

## Public API (TypeScript)
```ts
export class Executor {
  constructor(deps: { tools: ToolAdapters; safety: SafetyGuard; logger: Logger; events: EventBus });

  runGroup(steps: PlanStep[], cfg: Config, token: CancellationToken): Promise<StepResult[]>;
  runStep(step: PlanStep, cfg: Config, token: CancellationToken): Promise<StepResult>;
}
```

## Supporting Types
```ts
export type StepAction = "grep"|"glob"|"ls"|"read"|"applyPatch"|"edit"|"write"|"shell"|"git"|"gh"|"verify";
export interface StepResult { id: string; ok: boolean; fatal?: boolean; data?: any; error?: AgentError; ms: number; }
```

## Behavior
- `runGroup`:
  - Parallel executes read/search/status steps (cap by cfg.parallelism)
  - Cancels remaining on first fatal failure

- `runStep` (pseudocode):
```ts
switch(step.action){
  case "grep": return tools.grep(step.inputs);
  case "glob": return tools.glob(step.inputs);
  case "ls": return tools.ls(step.inputs);
  case "read": return tools.read(step.inputs);
  case "applyPatch": return guardedWrite(() => tools.applyPatch(step.inputs));
  case "edit": return guardedWrite(() => tools.edit(step.inputs));
  case "write": return guardedWrite(() => tools.write(step.inputs));
  case "shell": return guardedShell(step.inputs);
  case "git": return guardedShell(step.inputs); // via git wrapper
  case "gh": return guardedShell(step.inputs);  // via gh wrapper
  default: return { id: step.id, ok:false, fatal:true, error:{type:"PlanningError", message:"unknown action"}, ms:0};
}
```

## Guards
- `guardedWrite(fn)`:
  - Check SafetyGuard (paths within workspace)
  - Record EditIntent {file, contextBefore, contextAfter}
  - Retry on transient ToolExecutionError once

- `guardedShell(inputs)`:
  - Deny interactive/long-lived commands
  - Enforce timeout; redact secrets from logs

## Retry Policy
- Transient: exponential backoff (base 500ms, factor 2, max 3)
- Non-transient: no retry; surface

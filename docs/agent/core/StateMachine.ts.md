// File: agent/core/StateMachine.ts

## Purpose
Formalize states and allowed transitions.

## Public API (TypeScript)
```ts
export enum AgentState {
  Idle = "idle",
  Discovery = "discovery",
  Planning = "planning",
  ExecutingRead = "executing_read",
  ExecutingWrite = "executing_write",
  Verifying = "verifying",
  Committing = "committing",
  Summarizing = "summarizing",
  Done = "done"
}

export type AgentSignal =
  | { type: "TASK_ACCEPTED" }
  | { type: "DISCOVERY_DONE" }
  | { type: "PLAN_READY" }
  | { type: "READ_DONE" }
  | { type: "WRITE_DONE" }
  | { type: "VERIFY_GREEN" }
  | { type: "VERIFY_RED" }
  | { type: "COMMIT_DONE" }
  | { type: "CANCEL" }
  | { type: "TIMEOUT" };

export function nextState(state: AgentState, signal: AgentSignal): AgentState;
```

## Transition Table (excerpt)
- Idle + TASK_ACCEPTED → Discovery
- Discovery + DISCOVERY_DONE → Planning
- Planning + PLAN_READY → ExecutingRead
- ExecutingRead + READ_DONE → ExecutingWrite
- ExecutingWrite + WRITE_DONE → Verifying
- Verifying + VERIFY_GREEN → Committing
- Verifying + VERIFY_RED → ExecutingWrite (fix loop)
- Committing + COMMIT_DONE → Summarizing
- Any + CANCEL/TIMEOUT → Summarizing

## Guards & Invariants
- No write in read phase; no git in verify phase
- Cancel/Timeout shortcut to summarizing

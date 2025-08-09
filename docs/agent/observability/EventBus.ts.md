// File: agent/observability/EventBus.ts

## Purpose
Lightweight event emitter with typed events.

## Public API (TypeScript)
```ts
export type EventName = "plan_started"|"plan_finished"|"step_started"|"step_finished"|"step_failed"|"verification_started"|"verification_finished"|"commit_created"|"pr_created";
export class EventBus {
  on(name: EventName, handler: (payload: any) => void): void;
  off(name: EventName, handler: (payload: any) => void): void;
  emit(name: EventName, payload: any): void;
}
```

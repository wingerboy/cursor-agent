```ts
export type EventName =
  | "plan_started" | "plan_finished"
  | "step_started" | "step_finished" | "step_failed"
  | "verification_started" | "verification_finished"
  | "commit_created" | "pr_created";

type Handler = (payload: any) => void;

export class EventBus {
  private handlers = new Map<EventName, Set<Handler>>();
  on(name: EventName, handler: Handler) {
    if (!this.handlers.has(name)) this.handlers.set(name, new Set());
    this.handlers.get(name)!.add(handler);
  }
  off(name: EventName, handler: Handler) { this.handlers.get(name)?.delete(handler); }
  emit(name: EventName, payload: any) { this.handlers.get(name)?.forEach(h => { try { h(payload); } catch {} }); }
}
```
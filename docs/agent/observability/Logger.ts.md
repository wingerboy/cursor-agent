// File: agent/observability/Logger.ts

## Purpose
Structured logs and human-facing status/summary helpers.

## Public API (TypeScript)
```ts
export class Logger {
  info(event: string, details?: any): void;
  warn(event: string, details?: any): void;
  error(event: string, details?: any): void;
  statusUpdate(text: string): void;
  summary(text: string): void;
}
```

## Behavior
- JSON lines for machine-readability; concise status for users

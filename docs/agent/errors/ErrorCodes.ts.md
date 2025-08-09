// File: agent/errors/ErrorCodes.ts

## Purpose
Centralized error codes and severities for cross-module handling.

## Enum (TypeScript)
```ts
export enum ErrorCode {
  PlanningError = "PlanningError",
  SafetyViolation = "SafetyViolation",
  ToolTimeout = "ToolTimeout",
  ToolExecutionError = "ToolExecutionError",
  VerificationFailed = "VerificationFailed",
  GitOperationError = "GitOperationError",
  PRCreationError = "PRCreationError",
  ConfigInvalid = "ConfigInvalid",
  PathEscape = "PathEscape",
  DeniedShell = "DeniedShell",
  SchemaValidationFailed = "SchemaValidationFailed"
}

export type Severity = "info" | "warn" | "error" | "fatal";
```

## Defaults
- PlanningError: error
- SafetyViolation: fatal
- ToolTimeout: warn→error (on retries exhausted)
- ToolExecutionError: error
- VerificationFailed: error
- GitOperationError: error
- PRCreationError: error
- ConfigInvalid: fatal
- PathEscape: fatal
- DeniedShell: fatal
- SchemaValidationFailed: error

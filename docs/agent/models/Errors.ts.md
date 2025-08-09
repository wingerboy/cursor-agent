// File: agent/models/Errors.ts

## Types
```ts
export interface AgentError {
  type: string;        // see ErrorCodes
  message: string;
  tool?: string;       // adapter name
  inputsHash?: string; // hash of args
  attempt?: number;
  elapsedMs?: number;
}
```

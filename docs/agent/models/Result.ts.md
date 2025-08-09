// File: agent/models/Result.ts

## Types
```ts
export interface StepResult { id: string; ok: boolean; fatal?: boolean; data?: any; error?: AgentError; ms: number; }
export interface VerificationReport { ok: boolean; diagnostics?: string; buildMs?: number; testMs?: number; }
```

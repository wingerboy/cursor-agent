// File: agent/models/Tool.ts

## Types
```ts
export interface ToolCall { name: string; args: Record<string, any>; }
export interface ToolResult<T = any> { ok: boolean; data?: T; error?: AgentError; truncated?: boolean; }
```

// File: agent/models/Task.ts

## Types
```ts
export interface TaskInput {
  goal: string;
  constraints?: Array<{ type: "timeout" | "budget" | "deny"; valueMs?: number; what?: string }>;
  projectContext?: ProjectContext;
}

export interface TaskOutput {
  status: "success" | "failed";
  summary: string;
  artifacts?: Array<{ type: "file" | "link"; path: string }>;
  errors?: AgentError[];
}

export interface ProjectContext {
  rootDir: string;
  language?: "js"|"ts"|"py"|"java"|"go"|"rust"|"scala";
  buildCmd?: string;
  testCmd?: string;
}
```

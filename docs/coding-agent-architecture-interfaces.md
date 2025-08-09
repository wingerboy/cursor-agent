# Coding Agent Architecture — Interfaces & Sequences (Current)

## 1. Key Type Contracts (TS-style)

```ts
export interface TaskInput {
  goal: string;
  constraints?: Constraint[];
  projectContext?: ProjectContext;
}
export interface TaskOutput {
  status: "success" | "failed";
  summary: string;
  artifacts?: Artifact[];
  errors?: AgentError[];
}

export interface Plan {
  steps: PlanStep[];
  parallelGroups?: PlanStep[][];
}
export interface PlanStep {
  id: string;
  action:
    | "grep" | "glob" | "read" | "edit" | "applyPatch" | "write"
    | "shell" | "git" | "gh" | "verify" | "summarize";
  inputs: Record<string, any>;
  dependencies?: string[];
  timeoutMs?: number;
}

export interface ToolCall { name: string; args: Record<string, any>; }
export interface ToolResult<T = any> { ok: boolean; data?: T; error?: AgentError; truncated?: boolean; }

export interface Orchestrator { run(task: TaskInput): Promise<TaskOutput>; }
export interface TaskPlanner { makePlan(task: TaskInput): Promise<Plan>; }
export interface Verifier { runBuildAndTests(ctx: ProjectContext): Promise<VerificationReport>; }
export interface GitManager {
  status(): Promise<GitStatus>;
  diff(): Promise<string>;
  log(): Promise<string>;
  add(files: string[]): Promise<void>;
  commit(message: string): Promise<void>;
}
export interface SafetyGuard { enforce(toolCall: ToolCall): SafeDecision; }
```

### JSON Examples

TaskInput example:

```json
{
  "goal": "Add a new CLI flag --dry-run and update docs",
  "constraints": [
    {"type": "timeout", "valueMs": 600000}
  ],
  "projectContext": {
    "rootDir": ".",
    "language": "ts",
    "buildCmd": "npm run build",
    "testCmd": "npm test -s"
  }
}
```

Plan example (simplified):

```json
{
  "steps": [
    {"id":"s1","action":"grep","inputs":{"pattern":"--dry-run"}},
    {"id":"s2","action":"read","inputs":{"path":"src/cli.ts"},"dependencies":["s1"]},
    {"id":"s3","action":"applyPatch","inputs":{"file":"src/cli.ts","hunk":"..."},"dependencies":["s2"]},
    {"id":"s4","action":"verify","inputs":{},"dependencies":["s3"]},
    {"id":"s5","action":"git","inputs":{"op":"commit","message":"..."},"dependencies":["s4"]}
  ],
  "parallelGroups": [[{"id":"s1","action":"grep","inputs":{"pattern":"--dry-run"}}]]
}
```

TaskOutput example:

```json
{
  "status": "success",
  "summary": "Introduce --dry-run flag with docs; verified build/tests; committed changes.",
  "artifacts": [{"type":"file","path":"src/cli.ts"}],
  "errors": []
}
```

## 2. State Machine

Discovery → Planning → Execution → Verification → Summarization
- Discovery: parallel Grep/Glob/LS
- Planning: build DAG, merge read-only steps into parallel groups
- Execution: parallel reads → minimal edits → git ops
- Verification: build/tests → fix or proceed
- Summarization: generate high-signal summary

## 3. Sequences

### 3.1 Locate and Minimal Edit
1) Planner → parallel Grep/Glob/LS
2) Planner → parallel Read on candidates
3) Executor → ApplyPatch/Edit with minimal context
4) Verifier → Shell(build/test)
5) GitManager → status/diff/log → add/commit (heredoc)
6) PRManager (optional) → gh pr create

### 3.2 Commit with Pre-commit Hooks
- status/diff/log → add → commit
- if hooks modified files → add → commit --amend (once)

### 3.3 Create PR
- ensure branch tracking; push -u; gh pr create (heredoc body)

## 4. Safety & Concurrency
- Parallel whitelist: grep/glob/ls/read/status/diff/log
- Sequential set: applyPatch/edit/write/shell/git/gh/verify
- Shell denies: watch/tail -f/npm run dev/background/&/interactive
- Prefer tools over raw grep/find/cat/ls
- Timeouts: default 30s; max 600s

## 5. Config Schema
```ts
interface Config {
  parallelism: { maxReadOps: number };
  timeouts: { default: number; max: number };
  verification: { runBuild: boolean; runTests: boolean };
  vcs: { allowPush: boolean; enforceHeredoc: boolean };
  output: { statusUpdates: boolean; summaries: boolean; codeCitations: boolean };
}
```

## 6. Observability & Errors
- EventBus: step_started/step_finished/step_failed
- Logger: structured logs; status updates; final summary
- Error classes: ToolTimeoutError, SafetyViolationError, VerificationFailedError, GitOperationError, PlanningError

## 7. Extension Points
- SearchProvider: swap/augment Grep with embeddings/symbol index
- PlannerStrategy: rule-based → reflective multi-role planner
- EditEngine: text-context → AST-aware refactor engine
- TestSelector: full suite → impacted tests
- MemoryProvider: ephemeral → persistent repo knowledge

## 8. Known Gaps (for targeted iteration)
- No semantic/xref index; no AST edit guarantees; limited selective testing; no cross-session memory; no risk scoring.

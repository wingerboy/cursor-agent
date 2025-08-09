# Coding Agent Architecture — Extensibility

## Provider Interfaces

```ts
export interface SearchProvider {
  search(query: SearchQuery): Promise<SearchResults>;
}
export interface PlannerStrategy {
  plan(task: TaskInput, ctx: RepoProfile): Promise<Plan>;
}
export interface EditEngine {
  apply(change: ProposedEdit, file: SourceFile): Promise<EditResult>; // AST-aware optional
}
export interface TestSelector {
  selectImpacted(filesChanged: string[], ctx: RepoProfile): Promise<string[]>;
}
export interface MemoryProvider {
  load(repo: string): Promise<RepoProfile>;
  save(profile: RepoProfile): Promise<void>;
}
export interface SafetyPolicy {
  check(call: ToolCall): SafeDecision;
}
export interface VerifierRunner {
  run(ctx: ProjectContext): Promise<VerificationReport>;
}
```

## Lifecycle Hooks
- beforePlan, afterPlan
- beforeExecute(step), afterExecute(step, result)
- beforeVerify, afterVerify
- beforeCommit, afterCommit
- beforePR, afterPR

## Versioning & Contracts
- SemVer for provider interfaces; adapters must be backward compatible for minor versions
- Strict typed contracts; validation at boundary

## Packaging
- Providers loaded by name from registry (future); local binding by config for now

## Security Considerations
- Providers run within same safety sandbox; must honor timeouts and workspace boundaries

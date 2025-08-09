# Coding Agent — Core Deep Dive

## 0. Scope
Core ≈ Orchestrator, Executor, Verifier, Reviewer, StateMachine. 本文描述其状态、接口、并发、取消、幂等、事件，以及失败语义。

## 1. State Machine (Expanded)
States: idle → discovery → planning → executing_read → executing_write → verifying → committing? → summarizing → done

Transitions:
- idle → discovery: on task accepted
- discovery → planning: when search results collected (or time budget reached)
- planning → executing_read: plan built with parallelGroups
- executing_read → executing_write: all reads ok OR partial with acceptable degradation
- executing_write → verifying: writes applied without fatal errors
- verifying → executing_write: on fix-plan loop
- verifying → committing?: green verification and VCS allowed
- committing? → summarizing: commit/PR complete or skipped
- summarizing → done: output generated

Guards:
- Safety violations abort immediately
- Global timeout → summarizing with failure

## 2. Concurrency & Cancellation
- Read/search steps run in batches (size ≤ maxReadOps)
- If any step in a batch fails fatally, cancel the batch and downgrade plan
- Backpressure: reduce batch size by 50% on repeated timeouts for a provider
- Cooperative cancellation via CancellationToken per step

## 3. Idempotency & Ordering
- Reads are idempotent; cached by (path, offset, limit)
- Writes are ordered strictly; each write records an EditIntent {file, contextBefore, contextAfter}
- On duplicate write intent, skip if already applied

## 4. Verification Contract
- Input: ProjectContext {buildCmd, testCmd}
- Output: {ok: boolean, diagnostics: string, stats: {buildMs, testMs}}
- Policy: fail-fast on build error; if tests fail, extract file/line hints

## 5. Events (Emit)
- plan_started/plan_finished
- step_started/step_finished/step_failed {id, action, payloadHash, ms}
- verification_started/verification_finished {ok, buildMs, testMs}
- commit_created {hash}
- pr_created {url}

## 6. Error to Action Mapping
- SafetyViolation → abort
- ToolTimeout (transient) → retry (max 3, exp backoff)
- ToolExecution (non-timeout) → 1 retry, else surface
- VerificationFailed → request fix-plan once; if still red, surface

## 7. Orchestrator Interface (TS)
```ts
export interface Orchestrator {
  run(task: TaskInput, config?: Config): Promise<TaskOutput>;
}
```

## 8. Executor Semantics
- Resolve dependencies → execute parallelGroups → sequence writes
- Record EditIntents in Scratchpad for possible rollback
- Deny interactive/long-lived Shell calls at SafetyGuard

## 9. Reviewer Output
- High-signal summary (changes, impact, verification result)
- Risk score (optional) and follow-ups

## 10. Failure Modes & Recovery
- Partial read success → proceed if ≥ threshold coverage; else broaden discovery
- Write conflict (context not found) → re-read target file and rebase intent
- Git hook modified files → amend once

## 11. Invariants
- No commit on red verification
- No raw grep/find/cat/ls; adapters only
- No path escape outside workspace

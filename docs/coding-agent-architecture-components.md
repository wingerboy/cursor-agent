# Coding Agent Architecture — Components Detail

## Core
- Orchestrator
  - Responsibilities: lifecycle, state transitions, global timeouts, rollback routing
  - Anti-Responsibilities: business heuristics, tool specifics
  - Inputs: TaskInput, Config
  - Outputs: TaskOutput, Events
- Executor
  - Runs Plan: resolves dependencies, groups parallel reads, sequences writes
  - Retries on transient errors (tool timeouts), aborts on safety violations
- Verifier
  - Executes build/tests/static checks via Shell; collects reports
  - Policy: fail-fast; surfaces actionable diagnostics
- Reviewer
  - Generates summaries, change impact, follow-ups; optional risk score
- StateMachine
  - Discovery → Planning → Execution → Verification → Summarization

## Policy
- TaskPlanner
  - Rule set: grep-first discovery; minimize edits; verify-before-commit
  - Produces Plan (DAG) with parallelGroups
- ToolSelector
  - Maps actions to adapters; decides parallel vs sequential execution
- SafetyGuard
  - Denylist (commands), Allowlist (tools); max time; workspace boundaries
- CommitPolicy
  - Git flow, message style (why > what), amend-on-hook-change

## Tools (Adapter Layer)
- Grep/Glob/LS/Read/Write/ApplyPatch/Edit/Shell/Delete + ParallelRunner
- Contract: idempotent, timeout-aware, structured results; no interactive I/O

## VCS
- GitManager: status/diff/log/add/commit (heredoc)
- PRManager: branch checks, push -u, gh pr create (heredoc body)

## Memory
- Scratchpad: per-run ephemeral store (search findings, read snapshots, decisions)
- PlanStore: active plan DAG and step metadata
- Cache: TTL-based tool results (e.g., repeated reads)

## Observability
- EventBus: step_started/finished/failed; verification_report; commit_created; pr_created
- Logger: structured JSON + human-readable status updates

## Models/Types
- Task/Plan/Tool/Result/Errors (see interfaces doc)

## Execution Semantics
- Parallel Read Group: at most N (configurable), cancels on fatal error
- Sequential Writes: fail closes group; orchestrator decides retry/fix
- Verification: if tests fail → return to Execution with fix plan

## Error Classes (non-exhaustive)
- PlanningError, SafetyViolationError, ToolTimeoutError, ToolExecutionError,
  VerificationFailedError, GitOperationError, PRCreationError

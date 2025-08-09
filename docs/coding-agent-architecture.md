# Coding Agent Architecture (Current)

This document describes the current architecture of the coding agent, including modules, data flow, policies, and constraints. It is intended for technical review and targeted iteration.

## 1. Layered Architecture

- Core
  - Orchestrator: task state machine, concurrency, timeout, rollback
  - Executor: plan execution; parallel reads, sequential writes, retry
  - Verifier: build/test/static checks
  - Reviewer: self-check, change summary, risk assessment
  - StateMachine: Discovery → Planning → Execution → Verification → Summarization

- Policy
  - TaskPlanner: task decomposition and step ordering (rules-first)
  - ToolSelector: tool selection and concurrency plan
  - SafetyGuard: whitelist/blacklist, time limits, forbidden ops
  - CommitPolicy: commit/pr flow and message style

- Tools (adapters to host functions)
  - GrepAdapter, GlobAdapter, ReadAdapter, WriteAdapter, ApplyPatchAdapter, EditAdapter, ShellAdapter, LSAdapter, DeleteAdapter
  - ParallelRunner: multi-tool parallel aggregation

- VCS
  - GitManager: status/diff/log/add/commit (heredoc message)
  - PRManager: gh pr create and status

- Memory
  - Scratchpad: ephemeral per-session memory (search results, read snapshots)
  - PlanStore: current plan DAG
  - Cache: small result cache

- Observability
  - EventBus: step events (start/end/error)
  - Logger: structured logs, status updates, summaries

- Models/Config
  - Task, Plan, Tool, Result, Errors
  - Defaults (timeouts, parallelism), Rewrites (output templates)

## 2. Data Flow

1) Discovery: parallel Grep/Glob/LS to find files/symbols
2) Planning: group read-only steps into parallel batches; order writes/build/commit sequentially
3) Execution: parallel reads, minimal edits (ApplyPatch/Edit), then verification
4) Verification: build/test via Shell; failures loop back to execute
5) Summarization: high-level summary, impact, next steps

## 3. Quality Gates

- Before change: broad search → focused read; cite code with file and lines
- During change: minimal, context-precise edits; follow code_style
- After change: build/test; on failure, fix iteratively; only then commit

## 4. Git/PR Workflow

- Inspect: git status/diff/log
- Commit: add only relevant files; heredoc message focusing on "why"
- Pre-commit changes: auto amend once if hooks modified files
- PR: ensure branch/upstream, push -u, gh pr create (heredoc body), return URL

## 5. Concurrency & Safety

- Default parallelization for read/search/status ops; sequential for writes/build/git
- Safety: deny long-lived/interactive commands; prefer rg via Grep tool; avoid raw grep/find/cat/ls
- Timeouts: default 30s; max 10min

## 6. Configurables

- Parallelism threshold for read ops
- Timeouts
- Verification toggles
- VCS pushing policy (default: disabled)
- Output formatting toggles (status/summaries/code citations)

## 7. Known Limitations / Opportunities

- Search: regex-based; lacks semantic index and xref graph
- Planning: rule-based; lacks multi-agent roles and reflection loop
- Editing: non-AST-aware; lacks refactor safety net
- Verification: full build/tests; lacks impacted-path selective tests
- Memory: session-only; lacks cross-session knowledge and hot-spot map
- Rollback: coarse; lacks transactional edits and shadow branch
- Model routing: lacks multi-model candidate/merge and caching strategy

## 8. Milestone Ideas (for iteration planning)

- M1: Semantic search (embeddings + symbol table) and impacted tests
- M2: Planner with reflection (Planner/Implementer/Reviewer roles)
- M3: AST-aware edits and refactor safety checks
- M4: Observability dashboards and change-risk scoring
- M5: Persistent memory (repo profile, convention knowledge cards)

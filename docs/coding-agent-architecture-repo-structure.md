# Coding Agent Architecture — Repository Structure (Logical View)

```text
agent/
├─ core/
│  ├─ Orchestrator.ts            # task orchestrator: state machine/concurrency/timeout/rollback
│  ├─ Executor.ts                # plan runner: parallel reads, sequential writes, retry
│  ├─ Verifier.ts                # build/test/static checks
│  ├─ Reviewer.ts                # self-check, change summary, risk assessment
│  └─ StateMachine.ts            # Discovery → Planning → Execution → Verification → Summarization
├─ policy/
│  ├─ TaskPlanner.ts             # task decomposition and step ordering (rules-first)
│  ├─ ToolSelector.ts            # tool selection and concurrency plan
│  ├─ SafetyGuard.ts             # whitelist/blacklist, time limits, forbidden ops
│  └─ CommitPolicy.ts            # git/pr flow and message style
├─ tools/                        # adapters to host-provided functions
│  ├─ GrepAdapter.ts             # functions.Grep
│  ├─ GlobAdapter.ts             # functions.Glob
│  ├─ ReadAdapter.ts             # functions.Read
│  ├─ WriteAdapter.ts            # functions.Write
│  ├─ ApplyPatchAdapter.ts       # functions.ApplyPatch
│  ├─ EditAdapter.ts             # functions.Edit
│  ├─ ShellAdapter.ts            # functions.Shell (non-interactive, no long-lived)
│  ├─ LSAdapter.ts               # functions.LS
│  ├─ DeleteAdapter.ts           # functions.Delete
│  └─ ParallelRunner.ts          # multi_tool_use.parallel aggregator
├─ vcs/
│  ├─ GitManager.ts              # status/diff/log/add/commit (heredoc)
│  └─ PRManager.ts               # gh pr create / checks
├─ memory/
│  ├─ Scratchpad.ts              # ephemeral session memory
│  ├─ PlanStore.ts               # current plan DAG
│  └─ Cache.ts                   # TTL cache for tool results
├─ observability/
│  ├─ EventBus.ts                # step events (start/end/error)
│  └─ Logger.ts                  # structured logs, status updates, summaries
├─ models/
│  ├─ Task.ts
│  ├─ Plan.ts
│  ├─ Tool.ts
│  ├─ Result.ts
│  └─ Errors.ts
└─ config/
   ├─ Defaults.ts                # timeouts/parallelism/safety
   └─ Rewrites.ts                # output & commit/PR templates
```

Related Deep Dives:
- Core details: `docs/coding-agent-core.md`
- Policy details: `docs/coding-agent-policy.md`
- ADRs: `docs/adr/`
- Schemas: `docs/schemas/`

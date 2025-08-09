# Coding Agent Architecture — Sequence Diagrams (Textual)

## 1) Locate → Edit → Verify → Commit
```
UserGoal → Orchestrator.run
  → TaskPlanner.makePlan
    → ParallelRunner: Grep/Glob/LS (N)
    → ParallelRunner: Read(candidates)
    → Executor: ApplyPatch/Edit (sequential)
    → Verifier: Shell(build/test)
    → GitManager: status/diff/log → add/commit (heredoc)
    → PRManager (optional): gh pr create
  ← TaskOutput(summary, artifacts)
```

## 2) Pre-commit Hook Path
```
GitManager.commit → hooks modify files?
  yes → GitManager.add → GitManager.commit --amend (once)
  no  → proceed
```

## 3) Failure & Fix Loop
```
Verifier → failed
  → Reviewer: extract diagnostics
  → TaskPlanner: produce fix plan
  → Executor: apply minimal fixes
  → Verifier: rerun
  → (loop until success or budget exhausted)
```

## 4) Reflective Planner Loop
```
plan0 = makePlan(goal)
crit0 = critique(plan0, evidence)
if not crit0.validity.ok or crit0.coverage.missing not empty or crit0.risk.score > τ:
  plan1 = revise(plan0, crit0)
  execute(plan1)
else:
  execute(plan0)
```

# Coding Agent Architecture — Core Algorithms (Pseudocode)

## Orchestrator.run
```pseudo
function run(task, config):
  emit(plan_started)
  plan = TaskPlanner.makePlan(task)
  emit(plan_finished)

  for group in plan.parallelGroups:
    results = ParallelRunner.run(group, config)
    if any fatal(results):
      handleFatal(results)
      return failureSummary()

  for step in plan.steps where step not in parallelGroups:
    emit(step_started)
    result = Executor.run(step)
    if result.error is SafetyViolation:
      return failureSummary(result)
    if result.error is Transient and step.retryable:
      result = retryWithBackoff(step)
    emit(step_finished)

  report = Verifier.runBuildAndTests(context)
  if not report.ok:
    fixPlan = TaskPlanner.makeFixPlan(report)
    execute(fixPlan)
    report = Verifier.runBuildAndTests(context)
    if not report.ok:
      return failureSummary(report)

  vcsCommitIfNeeded()
  return successSummary()
```

## TaskPlanner.makePlan
```pseudo
inputs: TaskInput(goal, constraints, projectContext)
outputs: Plan(DAG)

1) discoveryQueries = expand(goal)
2) findings = ParallelRunner.run(Grep/Glob/LS on queries)
3) candidates = rank(findings)
4) reads = makeReadSteps(candidates)
5) edits  = proposeMinimalEdits(goal, candidates)
6) verify = build verify step(s)
7) git    = status/diff/log/add/commit (optional)
8) pr     = (optional) PR creation
9) group read-only steps into parallelGroups; order writes/verify/vcs sequential
```

## Executor.run
```pseudo
switch step.action:
  case grep/glob/ls/read: use adapters; return data
  case applyPatch/edit/write: enforce minimal context; record intent for rollback
  case shell: guard against denied commands; respect timeouts
  case git/gh: run via GitManager/PRManager with heredoc
  case verify: call Verifier
```

## SafetyGuard.enforce
```pseudo
if step is shell:
  if contains(deniedCommands) or background or interactive:
    deny
  if path escapes workspaceRoot:
    deny
allow
```

## Verifier.runBuildAndTests
```pseudo
build = shell(buildCmd)
if build.failed: return {ok:false, diagnostics:build.logs}

if runTests:
  tests = shell(testCmd)
  if tests.failed: return {ok:false, diagnostics:tests.logs}
return {ok:true}
```

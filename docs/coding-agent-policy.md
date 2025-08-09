# Coding Agent — Policy Deep Dive

## 0. Scope
Policy ≈ TaskPlanner, ToolSelector, SafetyGuard, CommitPolicy。本文给出策略规则、优先级、冲突解决与反射式规划接口草案。

## 1. TaskPlanner Algorithm (Detail)
Input: TaskInput(goal, projectContext)
Output: Plan {steps, parallelGroups}

Algorithm:
1) Query Expansion: derive multiple grep patterns (symbols, filenames, keywords, imports)
2) Parallel Discovery: Grep/Glob/LS in parallel; cap by maxSearchOps
3) Ranking: score findings by {path proximity, filename match, pattern density, recency}
4) Candidate Selection: top-K per pattern, de-dup by path
5) Read Steps: build Read for candidate files; group into parallel batch
6) Edit Proposal: infer minimal edit sites (function/class/route) based on snippets
7) Verify Step: add verify node after write nodes
8) VCS Steps: status/diff/log; commit step gated by verification
9) Optional PR: if branch is tracked and pushing allowed

Fix Plan Loop:
- Parse diagnostics; map failing files/tests to likely edit sites; generate micro-edits; re-verify

## 2. ToolSelector Heuristics
- Prefer GrepAdapter over Shell grep
- Prefer ApplyPatch for deterministic diffs; fall back to Edit for simple replacements
- Shell limited to build/test/git/gh commands (non-interactive)

## 3. SafetyGuard Rule Table (Excerpt)
| Category | Rule | Action |
|---|---|---|
| Shell | contains ["watch","tail -f","npm run dev","&"] | deny |
| Shell | interactive flags (-i for git add -i, etc.) | deny |
| Raw | direct `grep/find/cat/ls` | deny |
| FS | path contains `..` escaping workspace | deny |
| Timeout | requested > maxMs | clamp |

## 4. CommitPolicy
- Message via heredoc; 1-2 sentence why-first summary
- Add relevant files only; never commit secrets
- If hooks change files → add + amend once

## 5. Reflective Planner (Interface Draft)
```ts
export interface ReflectivePlanner extends TaskPlanner {
  critique(plan: Plan, evidence: Evidence): Critique;
  revise(plan: Plan, critique: Critique): Plan;
}
```
Critique Dimensions: coverage (files/paths), risk (blast radius), cost (latency), validity (dependencies satisfied)

## 6. Ranking Function (Sketch)
score = w1*filenameMatch + w2*patternDensity + w3*pathProximity + w4*recentEditBoost
Tie-breakers: tests dir proximity > src proximity for test edits

## 7. Degradation Policy
- Low budget/time: skip optional steps (PR creation), reduce batch size
- Poor coverage: iterate discovery with broadened queries

## 8. Outputs & Logs
- Persist planner decisions to Scratchpad.decisions for audit

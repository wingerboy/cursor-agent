# Reflective Planner — Code-Level Spec

## Interfaces (TypeScript)
```ts
export interface Evidence {
  findings: Array<{ path: string; line?: number; snippet?: string; score?: number }>;
  diagnostics?: string; // build/test errors
  metrics?: { timeBudgetMs?: number };
}

export interface Critique {
  coverage: { filesPlanned: string[]; filesSuggested: string[]; missing?: string[] };
  risk: { score: number; reasons: string[] };
  cost: { estMs: number; hotSteps?: string[] };
  validity: { ok: boolean; issues: string[] };
  suggestions: string[]; // human-readable
}

export interface ReflectivePlanner extends TaskPlanner {
  critique(plan: Plan, evidence: Evidence): Promise<Critique>;
  revise(plan: Plan, critique: Critique): Promise<Plan>;
}
```

## Critique Dimensions
- coverage: 是否覆盖关键文件/调用点/测试
- risk: 变更面大小/扇出/高脆弱路径
- cost: 预计耗时（并行/串行阶段分解）
- validity: 依赖是否闭合、步骤是否可执行

## Algorithms (Pseudocode)
```pseudo
critique(plan, evidence):
  C.filesPlanned = uniq(step.inputs.path for step in plan.steps if has path)
  C.filesSuggested = uniq(evidence.findings.path)
  C.missing = C.filesSuggested - C.filesPlanned
  C.risk.score = riskScore(plan)
  C.cost.estMs = estimate(plan)
  C.validity = validate(plan)
  C.suggestions = buildSuggestions(C)
  return C

revise(plan, critique):
  if critique.coverage.missing not empty:
    add read steps for missing files in early parallel group
  if critique.risk.score > threshold:
    split large edits; isolate into multiple applyPatch steps
  if not critique.validity.ok:
    fix dependency order; ensure verify after write
  rebalance parallelGroups based on cost hotSteps
  return newPlan
```

## Validation Rules
- 所有 write/edit 在 verify 前；git 在 verify 后
- parallelGroups 内仅包含读类步骤
- steps 的 dependencies 无环（DAG）

## Estimation
- 读类：均值/百分位延迟 * 并发折扣
- 写类：串行时间累加
- verify：build + tests 估算

## Risk Score (ref: docs/coding-agent-architecture-risk.md)
- size/fanout/churn/hotspot/complexity 加权

## JSON Examples
见 `docs/schemas/planner.reflective.schema.json`。

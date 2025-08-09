// File: agent/policy/TaskPlanner.ts

## Purpose
Decompose a natural-language goal into a concrete Plan (DAG), balancing coverage, risk, and cost. Provides fix-plan loop.

## Public API (TypeScript)
```ts
export interface TaskPlanner {
  makePlan(task: TaskInput): Promise<Plan>;
  makeFixPlan(from: VerificationReport & { lastPlan?: Plan; }): Promise<Plan>;
}
```

## Key Functions
- `makePlan(task)`
  - Input: `TaskInput { goal, constraints?, projectContext? }`
  - Output: `Plan { steps: PlanStep[], parallelGroups?: PlanStep[][] }`
  - Behavior:
    1) Query expansion → multiple grep patterns (symbols, files, keywords)
    2) Parallel discovery (Grep/Glob/LS) with cap `config.parallelism.maxSearchOps`
    3) Ranking findings (`filenameMatch`, `patternDensity`, `pathProximity`, `recency`)
    4) Select candidates Top-K; dedupe by path
    5) Build Read steps; group into first parallel batch
    6) Propose minimal edits (ApplyPatch/Edit) anchored by snippets
    7) Add Verify step after writes; add git/gh steps gated by verify

- `makeFixPlan(report)`
  - Input: `VerificationReport` (+ optional last plan for context)
  - Output: micro-fix `Plan`
  - Behavior: parse diagnostics (files/tests), map to likely edit sites, produce small ApplyPatch/Edit steps; re-verify

## Internal Helpers (TS signatures)
```ts
expandQueries(goal: string): string[];
rankFindings(findings: Finding[], ctx: ProjectContext): RankedFinding[];
selectCandidates(ranked: RankedFinding[], k: number): Candidate[];
makeReadSteps(cands: Candidate[]): PlanStep[];
proposeEdits(goal: string, cands: Candidate[]): PlanStep[]; // minimal diffs only
buildVerify(project: ProjectContext): PlanStep;
buildGitAndPR(cfg: Config): PlanStep[];
```

## Data Types (excerpt)
```ts
export interface Finding { path: string; line?: number; snippet?: string; score?: number; }
export interface Candidate { path: string; rationale: string; }
export interface RankedFinding extends Finding { rank: number; }
```

## Constraints & Policies
- Only read/search in parallel groups
- Writes must precede Verify; Git/PR only after green verification
- Skip PR if `vcs.allowPush=false`

## Telemetry
- Persist decision notes to `Scratchpad.decisions`
- Emit `plan_started/finished` with anonymized stats

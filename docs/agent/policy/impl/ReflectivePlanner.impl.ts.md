```ts
import { Plan } from "../../models/Plan";

export class ReflectivePlanner /* extends TaskPlanner */ {
  critique(plan: Plan, evidence: any) {
    const filesPlanned = new Set(plan.steps.map(s => s.inputs?.path).filter(Boolean));
    const filesSuggested = new Set((evidence.findings ?? []).map((f: any) => f.path));
    const missing = [...filesSuggested].filter(p => !filesPlanned.has(p));
    const risk = { score: Math.min(1, plan.steps.length / 20), reasons: [] as string[] };
    const cost = { estMs: plan.steps.length * 200, hotSteps: [] as string[] };
    const validity = { ok: plan.steps.every(s => !!s.action), issues: [] as string[] };
    return { coverage: { filesPlanned: [...filesPlanned], filesSuggested: [...filesSuggested], missing }, risk, cost, validity, suggestions: [] };
  }
  revise(plan: Plan, critique: any): Plan {
    const missingReads = (critique.coverage.missing as string[]).map((p, i) => ({ id: `mr${i}`, action: "read", inputs: { path: p } }));
    const reads = (plan.parallelGroups?.[0] ?? []).concat(missingReads);
    return { steps: [...missingReads, ...plan.steps], parallelGroups: [reads] };
  }
}
```
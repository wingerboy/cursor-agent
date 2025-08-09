```ts
import { Plan, PlanStep } from "../../models/Plan";

export class ReflectivePlanner {
  constructor(private deps: { graph?: { fanout(file: string): number } }) {}

  critique(plan: Plan, evidence: any) {
    const filesPlanned = new Set(plan.steps.map(s => s.inputs?.path).filter(Boolean));
    const filesSuggested = new Set((evidence.findings ?? []).map((f: any) => f.path));
    const missing = [...filesSuggested].filter(p => !filesPlanned.has(p));

    const size = plan.steps.filter(s => s.action === 'applyPatch' || s.action === 'edit').length;
    const fanout = [...filesPlanned].reduce((acc, f) => acc + (this.deps.graph?.fanout(f) ?? 0), 0);
    const riskScore = Math.min(1, 0.5 * (size / 10) + 0.5 * (fanout / 50));

    const estMs = plan.steps.reduce((ms, s) => ms + this.costOf(s), 0);
    const validity = { ok: this.validate(plan), issues: [] as string[] };

    return {
      coverage: { filesPlanned: [...filesPlanned], filesSuggested: [...filesSuggested], missing },
      risk: { score: riskScore, reasons: [] as string[] },
      cost: { estMs, hotSteps: plan.steps.filter(s => this.costOf(s) > 500).map(s => s.id) },
      validity,
      suggestions: missing.length ? ["Add reads for missing files"] : []
    };
  }

  revise(plan: Plan, critique: any): Plan {
    const adds: PlanStep[] = (critique.coverage.missing as string[]).map((p, i) => ({ id: `rv_read_${i}`, action: 'read', inputs: { path: p } }));
    const newReads = ((plan.parallelGroups?.[0] ?? []) as PlanStep[]).concat(adds);
    const steps = [...adds, ...plan.steps];
    return { steps, parallelGroups: [newReads] };
  }

  private validate(plan: Plan): boolean {
    const ids = new Set(plan.steps.map(s => s.id));
    return plan.steps.every(s => (s.dependencies ?? []).every(d => ids.has(d)));
  }

  private costOf(s: PlanStep): number {
    switch (s.action) {
      case 'grep': case 'glob': case 'ls': case 'read': return 100;
      case 'applyPatch': case 'edit': case 'write': return 400;
      case 'verify': return 3000;
      case 'git': case 'gh': return 200;
      default: return 150;
    }
  }
}
```
```ts
import { PlanStep } from "../../models/Plan";

export interface CancellationToken { cancelled(): boolean }
export interface StepResult { id: string; ok: boolean; fatal?: boolean; data?: any; error?: any; ms: number }

export class ParallelRunner {
  constructor(private deps: { logger: any; events: any; executor: any }) {}

  async run(steps: PlanStep[], cfg: any, token: CancellationToken): Promise<StepResult[]> {
    const cap = cfg.parallelism?.maxReadOps ?? 8;
    const chunks: PlanStep[][] = [];
    for (let i = 0; i < steps.length; i += cap) chunks.push(steps.slice(i, i + cap));
    const results: StepResult[] = [];
    for (const chunk of chunks) {
      const res = await Promise.all(chunk.map(s => this.deps.executor.runStep(s, cfg, token)));
      results.push(...res);
      if (res.some(r => r.fatal)) break;
    }
    return results;
  }
}
```
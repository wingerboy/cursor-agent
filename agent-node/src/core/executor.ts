import { Logger } from '../observability/logger.js';
import { PlanStep } from '../policy/impl/taskPlanner.js';

export class Executor {
  constructor(private deps: { logger: Logger }){}
  async runGroup(steps: PlanStep[]): Promise<any[]>{ return Promise.all(steps.map(s=>this.runStep(s))); }
  async runStep(step: PlanStep): Promise<any>{ this.deps.logger.info('step', step); return { ok:true, id: step.id }; }
}

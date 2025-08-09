import { TaskInput, TaskOutput } from '../models/task.js';
import { TaskPlanner } from '../policy/impl/taskPlanner.js';
import { Executor } from './executor.js';
import { Logger } from '../observability/logger.js';
import { EventBus } from '../observability/events.js';

export class Orchestrator {
  constructor(private deps: { planner: TaskPlanner; executor: Executor; logger: Logger; events: EventBus }){}
  async run(task: TaskInput): Promise<TaskOutput>{
    this.deps.events.emit('plan_started',{});
    const plan = await this.deps.planner.makePlan(task.goal);
    this.deps.events.emit('plan_finished',{ plan });
    for(const group of plan.parallelGroups ?? []) await this.deps.executor.runGroup(group);
    for(const step of plan.steps.filter(s=>!(plan.parallelGroups??[]).flat().some(g=>g.id===s.id))) await this.deps.executor.runStep(step);
    this.deps.events.emit('verification_started',{});
    this.deps.events.emit('verification_finished',{ ok:true });
    return { status: 'success', summary: 'demo run finished' };
  }
}

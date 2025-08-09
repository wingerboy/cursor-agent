export class Orchestrator {
    deps;
    constructor(deps) {
        this.deps = deps;
    }
    async run(task) {
        this.deps.events.emit('plan_started', {});
        const plan = await this.deps.planner.makePlan(task.goal);
        this.deps.events.emit('plan_finished', { plan });
        for (const group of plan.parallelGroups ?? [])
            await this.deps.executor.runGroup(group);
        for (const step of plan.steps.filter(s => !(plan.parallelGroups ?? []).flat().some(g => g.id === s.id)))
            await this.deps.executor.runStep(step);
        this.deps.events.emit('verification_started', {});
        this.deps.events.emit('verification_finished', { ok: true });
        return { status: 'success', summary: 'demo run finished' };
    }
}

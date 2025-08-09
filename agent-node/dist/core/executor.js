export class Executor {
    deps;
    constructor(deps) {
        this.deps = deps;
    }
    async runGroup(steps) { return Promise.all(steps.map(s => this.runStep(s))); }
    async runStep(step) { this.deps.logger.info('step', step); return { ok: true, id: step.id }; }
}

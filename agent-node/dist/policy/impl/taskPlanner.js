export class TaskPlanner {
    deps;
    constructor(deps) {
        this.deps = deps;
    }
    async makePlan(goal) {
        const r = { id: 'r1', action: 'read', inputs: { path: 'src/cli.ts' } };
        const e = { id: 'e1', action: 'edit', inputs: { targetFile: 'src/cli.ts', instruction: 'add dry-run flag', codeEdit: "// ..." }, dependencies: ['r1'] };
        const v = { id: 'v1', action: 'verify', inputs: {}, dependencies: ['e1'] };
        return { steps: [r, e, v], parallelGroups: [[r]] };
    }
}

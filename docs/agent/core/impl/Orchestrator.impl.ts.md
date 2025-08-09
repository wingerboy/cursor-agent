```ts
import { TaskInput, TaskOutput } from "../../models/Task";
import { Plan } from "../../models/Plan";
import { Executor } from "../Executor";
import { Verifier } from "../Verifier";
import { GitManager } from "../../vcs/GitManager";
import { PRManager } from "../../vcs/PRManager";
import { TaskPlanner } from "../../policy/TaskPlanner";
import { SafetyGuard } from "../../policy/SafetyGuard";
import { Logger } from "../../observability/Logger";
import { EventBus } from "../../observability/EventBus";
import { Defaults } from "../../config/Defaults";

export class Orchestrator {
  constructor(
    private deps: { planner: TaskPlanner; executor: Executor; verifier: Verifier; git: GitManager; pr?: PRManager; safety: SafetyGuard; logger: Logger; events: EventBus },
    private config = Defaults
  ) {}

  private cancelled = false;
  cancel(reason?: string) { this.cancelled = true; this.deps.logger.warn("cancel", { reason }); }

  async run(task: TaskInput, overrides = {}): Promise<TaskOutput> {
    const cfg = { ...this.config, ...overrides } as typeof Defaults;
    try {
      this.deps.events.emit("plan_started", { task });
      const plan = await this.deps.planner.makePlan(task);
      this.deps.events.emit("plan_finished", { plan });

      await this.runParallelGroups(plan);
      await this.runSequentialSteps(plan);

      const report = await this.deps.verifier.runBuildAndTests(task.projectContext ?? {}, cfg);
      if (!report.ok) {
        const fix = await this.deps.planner.makeFixPlan({ ...report, lastPlan: plan });
        await this.runFix(fix);
        const rep2 = await this.deps.verifier.runBuildAndTests(task.projectContext ?? {}, cfg);
        if (!rep2.ok) return { status: "failed", summary: "Verification failed", errors: [{ type: "VerificationFailed", message: rep2.diagnostics ?? "" }] };
      }

      await this.commitIfNeeded();
      await this.createPRIfRequested();
      return { status: "success", summary: "Plan executed and verified" };
    } catch (e: any) {
      return { status: "failed", summary: `Execution error: ${e?.message ?? e}`, errors: [{ type: e?.type ?? "ToolExecutionError", message: String(e?.message ?? e) }] };
    }
  }

  private async runParallelGroups(plan: Plan) {
    for (const group of plan.parallelGroups ?? []) {
      const res = await this.deps.executor.runGroup(group, this.config as any, { cancelled: () => this.cancelled });
      if (res.some(r => r.fatal)) throw new Error("parallel_group_failed");
    }
  }

  private async runSequentialSteps(plan: Plan) {
    for (const step of plan.steps.filter(s => !this.inParallelGroups(s, plan))) {
      const r = await this.deps.executor.runStep(step, this.config as any, { cancelled: () => this.cancelled });
      if (r.fatal) throw new Error(r.error?.message ?? "step_failed");
    }
  }

  private inParallelGroups(step: any, plan: Plan) { return (plan.parallelGroups ?? []).some(g => g.some(s => s.id === step.id)); }
  private async runFix(fixPlan: Plan) { await this.runParallelGroups(fixPlan); await this.runSequentialSteps(fixPlan); }
  private async commitIfNeeded() { /* call GitManager.status/diff/add/commit with heredoc */ }
  private async createPRIfRequested() { /* call PRManager if allowed */ }
}
```
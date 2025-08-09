```ts
import { PlanStep } from "../../models/Plan";
import { Logger } from "../../observability/Logger";
import { EventBus } from "../../observability/EventBus";
import { SafetyGuard } from "../../policy/SafetyGuard";

export interface CancellationToken { cancelled(): boolean }
export interface StepResult { id: string; ok: boolean; fatal?: boolean; data?: any; error?: any; ms: number }

export class Executor {
  constructor(private deps: { tools: any; safety: SafetyGuard; logger: Logger; events: EventBus }) {}

  async runGroup(steps: PlanStep[], cfg: any, token: CancellationToken): Promise<StepResult[]> {
    const promises = steps.map(s => this.runStep(s, cfg, token));
    const results = await Promise.all(promises);
    if (results.some(r => r.fatal)) return results;
    return results;
  }

  async runStep(step: PlanStep, cfg: any, token: CancellationToken): Promise<StepResult> {
    const t0 = Date.now();
    this.deps.events.emit("step_started", { id: step.id, action: step.action });
    try {
      const res = await this.dispatch(step, cfg, token);
      const r = { id: step.id, ok: true, data: res, ms: Date.now() - t0 };
      this.deps.events.emit("step_finished", { ...r, action: step.action, ok: true });
      return r;
    } catch (e: any) {
      const r = { id: step.id, ok: false, fatal: true, error: { type: e?.type ?? "ToolExecutionError", message: String(e?.message ?? e) }, ms: Date.now() - t0 };
      this.deps.events.emit("step_failed", { ...r, action: step.action });
      return r;
    }
  }

  private async dispatch(step: PlanStep, cfg: any, token: CancellationToken) {
    switch (step.action) {
      case "grep": return this.deps.tools.grep.search(step.inputs.pattern, step.inputs, step.timeoutMs);
      case "glob": return this.deps.tools.glob.find(step.inputs.globPattern, step.inputs, step.timeoutMs);
      case "ls": return this.deps.tools.ls.list(step.inputs.path, step.inputs.ignore, step.timeoutMs);
      case "read": return this.deps.tools.read.read(step.inputs.path, step.inputs.offset, step.inputs.limit, step.timeoutMs);
      case "applyPatch": return this.writeGuard(() => this.deps.tools.applyPatch.apply(step.inputs.file, step.inputs.patch ?? step.inputs.hunk, step.timeoutMs));
      case "edit": return this.writeGuard(() => this.deps.tools.edit.edit(step.inputs.targetFile, step.inputs.instruction, step.inputs.codeEdit, step.timeoutMs));
      case "write": return this.writeGuard(() => this.deps.tools.write.write(step.inputs.path, step.inputs.contents, step.timeoutMs));
      case "shell": return this.shellGuard(step.inputs);
      case "git": return this.shellGuard(step.inputs);
      case "gh": return this.shellGuard(step.inputs);
      case "verify": return { ok: true };
      default: throw new Error(`Unknown action ${step.action}`);
    }
  }

  private async writeGuard<T>(fn: () => Promise<T>): Promise<T> {
    // ensure SafetyGuard path checks happen inside adapters; could add extra checks here
    return await fn();
  }

  private async shellGuard(args: any) {
    // SafetyGuard enforce happens before execution inside ShellAdapter
    return await this.deps.tools.shell.run(args);
  }
}
```
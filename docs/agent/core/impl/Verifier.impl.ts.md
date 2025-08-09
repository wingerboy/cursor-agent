```ts
import { ProjectContext } from "../../models/Task";
import { Logger } from "../../observability/Logger";
import { EventBus } from "../../observability/EventBus";

export interface VerificationReport { ok: boolean; diagnostics?: string; buildMs?: number; testMs?: number }

export class Verifier {
  constructor(private deps: { shell: any; logger: Logger; events: EventBus }) {}

  async runBuildAndTests(ctx: ProjectContext, cfg: any): Promise<VerificationReport> {
    this.deps.events.emit("verification_started", {});
    const t0 = Date.now();
    const build = await this.deps.shell.run({ command: ctx.buildCmd!, timeout: cfg.timeouts.maxMs, description: "build" });
    const tBuild = Date.now() - t0;
    if (build.code !== 0) {
      const rep = { ok: false, diagnostics: this.sanitize(build.stderr || build.stdout || ""), buildMs: tBuild };
      this.deps.events.emit("verification_finished", rep); return rep;
    }
    let testMs = 0;
    if (cfg.verification.runTests && ctx.testCmd) {
      const t1 = Date.now();
      const tests = await this.deps.shell.run({ command: ctx.testCmd, timeout: cfg.timeouts.maxMs, description: "tests" });
      testMs = Date.now() - t1;
      if (tests.code !== 0) {
        const rep = { ok: false, diagnostics: this.sanitize(tests.stderr || tests.stdout || ""), buildMs: tBuild, testMs };
        this.deps.events.emit("verification_finished", rep); return rep;
      }
    }
    const rep = { ok: true, buildMs: tBuild, testMs };
    this.deps.events.emit("verification_finished", rep);
    return rep;
  }

  private sanitize(s: string) { return s.replace(/(AKIA[0-9A-Z]{16})/g, "[REDACTED]"); }
}
```
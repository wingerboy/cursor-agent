// File: agent/core/Verifier.ts

## Purpose
Run build/tests/static checks; return diagnostics and timing.

## Public API (TypeScript)
```ts
export interface VerificationReport { ok: boolean; diagnostics?: string; buildMs?: number; testMs?: number; }
export class Verifier {
  constructor(deps: { shell: ShellAdapter; logger: Logger; events: EventBus });
  runBuildAndTests(ctx: ProjectContext, cfg: Config): Promise<VerificationReport>;
}
```

## Behavior (pseudocode)
```ts
async runBuildAndTests(ctx, cfg){
  this.events.emit("verification_started", {});
  const t0 = now();
  const build = await this.shell.run({command: ctx.buildCmd, timeout: cfg.timeouts.maxMs});
  if(build.code !== 0){
    const rep = { ok:false, diagnostics: build.stderr ?? build.stdout, buildMs: elapsed(t0) };
    this.events.emit("verification_finished", rep); return rep;
  }
  let testMs = 0;
  if(cfg.verification.runTests && ctx.testCmd){
    const t1 = now();
    const tests = await this.shell.run({command: ctx.testCmd, timeout: cfg.timeouts.maxMs});
    testMs = elapsed(t1);
    if(tests.code !== 0){
      const rep = { ok:false, diagnostics: tests.stderr ?? tests.stdout, buildMs: elapsed(t0)-testMs, testMs };
      this.events.emit("verification_finished", rep); return rep;
    }
  }
  const rep = { ok:true, buildMs: cfg.verification.runTests ? (elapsed(t0)-testMs) : elapsed(t0), testMs };
  this.events.emit("verification_finished", rep);
  return rep;
}
```

## Diagnostics
- Prefer stderr; fallback to stdout
- Redact secrets-like tokens before logging

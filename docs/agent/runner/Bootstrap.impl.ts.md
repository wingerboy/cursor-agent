```ts
import { Orchestrator } from "../core/impl/Orchestrator.impl";
import { Executor } from "../core/impl/Executor.impl";
import { Verifier } from "../core/impl/Verifier.impl";
import { TaskPlanner } from "../policy/impl/TaskPlanner.impl";
import { SafetyGuard } from "../policy/impl/SafetyGuard.impl";
import { CommitPolicy } from "../policy/impl/CommitPolicy.impl";
import { GitManager } from "../vcs/impl/GitManager.impl";
import { PRManager } from "../vcs/impl/PRManager.impl";
import { Logger } from "../observability/impl/Logger.impl";
import { EventBus } from "../observability/impl/EventBus.impl";

export function bootstrap(functions: any, defaults: any){
  const logger = new Logger();
  const events = new EventBus();
  const safety = new SafetyGuard(defaults);
  const tools = {
    grep: { search: (p: string, o: any) => functions.Grep?.(o) },
    glob: { find: (g: string, o: any) => functions.Glob?.(o) },
    ls:   { list: (p: string, i: string[]) => functions.LS?.({ path: p, ignore: i }) },
    read: { read: (p: string, o?: number, l?: number) => functions.Read?.({ path: p, offset: o, limit: l }) },
    write:{ write: (p: string, c: string) => functions.Write?.({ path: p, contents: c }) },
    applyPatch:{ apply: (f: string, h: string) => functions.ApplyPatch?.({ file_path: f, patch_content: h }) },
    edit: { edit: (t: string, i: string, e: string) => functions.Edit?.({ target_file: t, instructions: i, code_edit: e }) },
    shell: { run: (a: any) => functions.Shell?.(a) },
  };
  const executor = new Executor({ tools, safety, logger, events });
  const verifier = new Verifier({ shell: tools.shell, logger, events });
  const planner  = new TaskPlanner({ grep: tools.grep, glob: tools.glob, ls: tools.ls, logger });
  const git      = new GitManager({ shell: tools.shell, logger });
  const pr       = new PRManager({ shell: tools.shell, logger });
  const orch     = new Orchestrator({ planner, executor, verifier, git, pr, safety, logger, events }, defaults);
  const commitPolicy = new CommitPolicy();
  return { orch, commitPolicy, logger, events };
}
```
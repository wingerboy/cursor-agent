```ts
import { bootstrap } from "./Bootstrap.impl";
import { Defaults } from "../config/Defaults";
import { commitFlow } from "../vcs/impl/CommitFlow.impl";
import { CommitPolicy } from "../policy/impl/CommitPolicy.impl";

export async function runTask(functions: any, goal: string){
  const { orch, logger, events } = bootstrap(functions, Defaults);
  const out = await orch.run({ goal, projectContext: { rootDir: ".", buildCmd: "npm run build", testCmd: "npm test -s" } });
  logger.summary(out.summary);
  // In real flow, collect changed files from Executor/Reviewer
  const changes = { files: ["src/cli.ts"] };
  await commitFlow((orch as any).deps.git, new CommitPolicy(), changes, { ok: out.status === 'success' });
}
```
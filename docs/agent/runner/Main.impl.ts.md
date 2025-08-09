```ts
import { bootstrap } from "./Bootstrap.impl";
import { Defaults } from "../config/Defaults";

async function main(){
  // In real usage, bind to host-provided functions.* tools here
  const functions = {} as any;
  const { orch } = bootstrap(functions, Defaults);
  const out = await orch.run({ goal: "Add --dry-run flag", projectContext: { rootDir: ".", language: "ts", buildCmd: "npm run build", testCmd: "npm test -s" } });
  console.log(out.summary);
}

main().catch(err => { console.error(err); process.exit(1); });
```
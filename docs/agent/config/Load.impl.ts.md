```ts
import fs from 'node:fs/promises';

export async function loadConfig(path = 'docs/agent.config.json', defaults: any){
  try{ const s = await fs.readFile(path, 'utf8'); const cfg = JSON.parse(s); return { ...defaults, ...cfg }; }
  catch{ return defaults; }
}
```
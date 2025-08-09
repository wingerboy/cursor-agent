```ts
import { runTask } from "../runner/Integration.impl";

test('integration smoke', async () => {
  const functions = { Shell: async () => ({ stdout: '', stderr: '', code: 0 }) } as any;
  await runTask(functions, 'noop');
});
```
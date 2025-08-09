```ts
import { Executor } from "../core/impl/Executor.impl";

it('runs read step', async () => {
  const ex = new Executor({ tools: { read: { read: async () => ({ content: 'ok' }) } }, safety: {} as any, logger: console as any, events: { emit: ()=>{} } as any });
  const out = await ex.runStep({ id: 'r1', action: 'read', inputs: { path: 'a.txt' } } as any, {} as any, { cancelled: ()=>false });
  expect(out.ok).toBe(true);
});
```
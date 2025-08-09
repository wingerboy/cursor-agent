```ts
import { TaskPlanner } from "../policy/impl/TaskPlanner.impl";

it('produces plan with read and verify', async () => {
  const p = new TaskPlanner({ grep: { search: async() => ({matches:[]}) }, glob:{ find: async()=>[] }, ls:{ list: async()=>[] }, logger: console });
  const plan = await p.makePlan({ goal: 'add flag' } as any);
  expect(plan.steps.some(s => s.action === 'read')).toBeTruthy();
  expect(plan.steps.some(s => s.action === 'verify')).toBeTruthy();
});
```
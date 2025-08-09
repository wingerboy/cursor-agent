```ts
import { SafetyGuard } from "../policy/impl/SafetyGuard.impl";

it('denies long-lived commands', () => {
  const g = new SafetyGuard({ timeouts: { maxMs: 600000 }, safety: { workspaceRoot: '.' } });
  const d = g.enforce({ name: 'shell', args: { command: 'npm run dev' } });
  expect(d.allow).toBe(false);
});
```
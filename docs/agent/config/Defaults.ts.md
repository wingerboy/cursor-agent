// File: agent/config/Defaults.ts

## Defaults
```ts
export const Defaults = {
  parallelism: { maxReadOps: 8, maxSearchOps: 8 },
  timeouts: { defaultMs: 30_000, maxMs: 600_000 },
  verification: { runBuild: true, runTests: true },
  vcs: { allowPush: false, requireHeredoc: true },
  safety: { denyShell: ["watch","tail -f","npm run dev","&"], denyRawCommands: ["grep","find","cat","ls"], workspaceRoot: "." },
  output: { statusUpdates: true, summaries: true, codeCitations: true }
} as const;
```

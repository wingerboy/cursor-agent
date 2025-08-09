# Coding Agent Architecture — Config Schema & Defaults

```ts
export interface Config {
  parallelism: {
    maxReadOps: number;           // default 8
    maxSearchOps?: number;        // default 8
  };
  timeouts: {
    defaultMs: number;            // default 30_000
    maxMs: number;                // cap 600_000
  };
  verification: {
    runBuild: boolean;            // default true
    runTests: boolean;            // default true
    buildCmd?: string;
    testCmd?: string;
  };
  vcs: {
    allowPush: boolean;           // default false
    requireHeredoc: boolean;      // default true
    branch?: string;
  };
  safety: {
    denyShell: string[];          // ["watch", "tail -f", "npm run dev", "&", ...]
    denyRawCommands: string[];    // ["grep", "find", "cat", "ls"]
    workspaceRoot?: string;       // disallow path escapes
  };
  output: {
    statusUpdates: boolean;       // default true
    summaries: boolean;           // default true
    codeCitations: boolean;       // default true
  };
}
```

## Defaults
- parallelism.maxReadOps = 8
- parallelism.maxSearchOps = 8
- timeouts.defaultMs = 30_000; maxMs = 600_000
- verification.runBuild = true; runTests = true
- vcs.allowPush = false; requireHeredoc = true
- safety.denyShell = [watch, tail -f, npm run dev, background &, interactive]
- safety.denyRawCommands = [grep, find, cat, ls]
- output.statusUpdates/summaries/codeCitations = true

## Overrides
- Environment-based overrides accepted per run (task.projectContext)
- Repository-specific defaults possible via config file (future)

# End-to-End Example — Minimal Feature Task

## TaskInput
```json
{
  "goal": "Add --dry-run flag to CLI and update docs",
  "projectContext": {"language":"ts","buildCmd":"npm run build","testCmd":"npm test -s"}
}
```

## Plan (excerpt)
```json
{
  "steps": [
    {"id":"q1","action":"grep","inputs":{"pattern":"program.option"}},
    {"id":"r1","action":"read","inputs":{"path":"src/cli.ts"},"dependencies":["q1"]},
    {"id":"e1","action":"applyPatch","inputs":{"file":"src/cli.ts","hunk":"--- a\n+++ b\n@@ ..."},"dependencies":["r1"]},
    {"id":"v1","action":"verify","inputs":{},"dependencies":["e1"]},
    {"id":"g1","action":"git","inputs":{"op":"commit","message":"..."},"dependencies":["v1"]}
  ],
  "parallelGroups": [[{"id":"q1","action":"grep"}]]
}
```

## Step Logs (simplified)
- step_started q1 grep
- step_finished q1 ok {matches: 12}
- step_started r1 read src/cli.ts
- step_finished r1 ok {bytes: 4200}
- step_started e1 applyPatch src/cli.ts
- step_finished e1 ok {linesChanged: 18}
- verification_started v1
- verification_finished v1 ok {buildMs: 4200, testMs: 9800}
- commit_created {hash: "abc123"}

## Commit (heredoc)
```
feat(cli): add --dry-run flag and update docs

Why: allow users to simulate actions without side effects.
Impact: CLI parser and docs; verified build/tests.
```

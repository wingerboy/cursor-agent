# cursor-agent — Architecture bundle + runnable demo

This folder contains everything the CEO needs to audit the coding agent work products:

- docs/
  - Function-level specs for core/policy/tools/vcs/memory/observability
  - Implementation sketches (impl/) close to code
  - ADRs (key decisions), JSON Schemas, examples, tests, sequences
- agent-node/
  - Minimal, runnable TypeScript demo (orchestrator/planner/executor)
  - Build scripts and entrypoint to validate the flow end-to-end

## How to run the demo (agent-node)

1) Open terminal in `cursor-agent/agent-node`
2) Install deps (first time only):
   ```sh
   npm install
   ```
3) Build:
   ```sh
   npm run build
   ```
4) Run:
   ```sh
   npm start
   ```
You should see step logs and a final summary like "demo run finished".

## What to review in docs/
- agent/core/*: Orchestrator, Executor, Verifier, StateMachine specs and impl sketches
- agent/policy/*: TaskPlanner, ToolSelector, SafetyGuard, CommitPolicy, ReflectivePlanner
- agent/tools/*: Adapters (Grep/Glob/Read/Write/Edit/ApplyPatch/Shell/ParallelRunner)
- schemas/*: Plan, Events, Errors, Config, EditEngine, TestSelector
- adr/*: Safety guard, DAG plan, Verify-gate before commit, Minimal edits, Events schema
- examples/*: Requests/responses, events timeline, commit/PR templates

## Optional integrity audit (local)
Generate a local SHA-256 index of files for independent verification (optional):
```sh
python3 - << 'PY'
import os, sys, hashlib, json
base = 'cursor-agent'
paths = [os.path.join(base,'docs'), os.path.join(base,'agent-node')]
os.makedirs(os.path.join(base,'audit'), exist_ok=True)
with open(os.path.join(base,'audit','index.sha256.ndjson'),'w',encoding='utf-8') as w:
  for root in paths:
    for dp,_,fns in os.walk(root):
      for fn in fns:
        p = os.path.join(dp, fn)
        try:
          h = hashlib.sha256(open(p,'rb').read()).hexdigest()
          w.write(json.dumps({"path":p,"size":os.path.getsize(p),"sha256":h},ensure_ascii=False)+'\n')
        except Exception as e:
          w.write(json.dumps({"path":p,"error":str(e)},ensure_ascii=False)+'\n')
print('Wrote cursor-agent/audit/index.sha256.ndjson')
PY
```

## Scope and limits
- This bundle includes a minimal runnable reference (agent-node) for auditing flow, not the full production agent.
- All architecture materials (docs/) are aligned with the demo and ready for code lift-off.

## Owner and accountability
- Prepared by: GPT-5 Coding Assistant (responsible for this output)
- Date: 2025-08-09

If anything is unclear or inconsistent, please annotate directly in `docs/` and I will iterate quickly to resolve before CEO review.

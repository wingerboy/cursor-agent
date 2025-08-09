// File: agent/policy/SafetyGuard.ts

## Purpose
Enforce safety at tool boundary: deny dangerous shell commands, path traversal, raw command usage; clamp timeouts; redact secrets.

## Public API (TypeScript)
```ts
export interface SafetyDecision { allow: boolean; reason?: string; }
export class SafetyGuard {
  constructor(cfg: Config);
  enforce(toolCall: ToolCall): SafetyDecision;
  sanitizeLogs(output: string): string;
}
```

## Rules (Non-exhaustive)
- Deny shell: `watch`, `tail -f`, `npm run dev`, background `&`, interactive flags
- Deny raw commands: `grep`, `find`, `cat`, `ls` (use adapters instead)
- Clamp timeouts: `> cfg.timeouts.maxMs` → clamp
- Path traversal: reject paths containing `..` outside `cfg.safety.workspaceRoot`
- Secrets: redact patterns (AWS keys, api_key, tokens)

## Implementation Sketch
```ts
enforce(call){
  if(call.name === 'shell'){
    if(matchesDenied(call.args.command)) return {allow:false, reason:'denied shell command'};
    if(containsInteractive(call.args.command)) return {allow:false, reason:'interactive not allowed'};
  }
  if(requiresPath(call) && escapesWorkspace(call, cfg.safety.workspaceRoot))
    return {allow:false, reason:'path escape'};
  if(call.args.timeout && call.args.timeout > cfg.timeouts.maxMs)
    call.args.timeout = cfg.timeouts.maxMs;
  return {allow:true};
}
```

## Telemetry
- Log denied calls with sanitized context; no secrets in logs

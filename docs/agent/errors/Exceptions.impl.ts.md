```ts
export class AgentException extends Error { constructor(public type: string, msg: string){ super(msg); } }
export class SafetyViolation extends AgentException { constructor(msg: string){ super('SafetyViolation', msg); } }
export class ToolTimeout extends AgentException { constructor(msg: string){ super('ToolTimeout', msg); } }
export class VerificationFailed extends AgentException { constructor(msg: string){ super('VerificationFailed', msg); } }
```
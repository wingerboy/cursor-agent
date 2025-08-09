```ts
import { Config } from "../../config/Defaults";

export class SafetyGuard {
  constructor(private cfg: any) {}
  enforce(call: { name: string; args: any }) {
    if (call.name === "shell") {
      const cmd = String(call.args.command ?? "");
      if (/(\bwatch\b|tail\s+-f|npm\s+run\s+dev|\s&\s?$)/.test(cmd)) return { allow: false, reason: "denied shell" };
      if (/(^|\s)-i(\s|$)/.test(cmd) && /\bgit\b/.test(cmd)) return { allow: false, reason: "interactive git denied" };
    }
    if (this.requiresPath(call)) {
      const p = String(call.args.path ?? call.args.file ?? "");
      if (p.includes("..")) return { allow: false, reason: "path escape" };
    }
    if (call.args.timeout && call.args.timeout > this.cfg.timeouts.maxMs) call.args.timeout = this.cfg.timeouts.maxMs;
    return { allow: true };
  }
  private requiresPath(call: any) { return ["read","write","applyPatch","edit","ls","delete"].includes(call.name); }
}
```
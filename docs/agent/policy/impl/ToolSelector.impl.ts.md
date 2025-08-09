```ts
import { StepAction } from "../../models/Plan";

export class ToolSelector {
  pickAdapter(action: StepAction): string {
    switch(action){
      case 'grep': return 'GrepAdapter';
      case 'glob': return 'GlobAdapter';
      case 'ls': return 'LSAdapter';
      case 'read': return 'ReadAdapter';
      case 'applyPatch': return 'ApplyPatchAdapter';
      case 'edit': return 'EditAdapter';
      case 'write': return 'WriteAdapter';
      case 'shell': return 'ShellAdapter';
      case 'git': return 'ShellAdapter';
      case 'gh': return 'ShellAdapter';
      case 'verify': return 'Verifier';
      default: return 'Unknown';
    }
  }
  isParallelizable(action: StepAction): boolean {
    return ['grep','glob','ls','read'].includes(action);
  }
  timeoutFor(action: StepAction, defaultMs: number): number {
    return action === 'verify' ? defaultMs * 10 : defaultMs;
  }
}
```
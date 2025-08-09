```ts
import { GitManager } from "./GitManager.impl";
import { CommitPolicy } from "../../policy/CommitPolicy";

export async function commitFlow(git: GitManager, policy: CommitPolicy, changes: { files: string[] }, report: any) {
  if (!policy.shouldCommit({ files: changes.files, linesChanged: 0 }, report)) return;
  await git.add(changes.files);
  const msg = policy.buildCommitMessage({ why: "implement feature", impact: "files updated", verification: report.ok ? "green" : "red" });
  await git.commit(`$(cat <<'EOF'\n${msg}\nEOF\n)`);
  // handle hooks
  const st = await git.status();
  if (policy.shouldAmendOnHookChange() && (st.staged.length || st.unstaged.length)) {
    await git.add([...st.staged, ...st.unstaged]);
    await git.amend();
  }
}
```
import { fileURLToPath } from "node:url";

const skills = fileURLToPath(new URL("../skills/", import.meta.url));
const additionalContext = `Poteto mode for Codex. Use only native Codex planning and permitted native agents. Inherit model and effort. Ignore other hosts' orchestration instructions in pstack.
For substantial features, debugging, refactors, investigations or explicit Poteto requests, use the matching playbook in ${skills}poteto-mode/playbooks/ and read relevant skills relative to ${skills}. Use figure-it-out/SKILL.md if none fits. Follow one workflow. After compaction, recover the active playbook and resume unfinished checks. Workers stay within their brief. Verify the result and respect project rules and approvals.`;

console.log(JSON.stringify({
  hookSpecificOutput: { hookEventName: "UserPromptSubmit", additionalContext },
}));

import { fileURLToPath } from "node:url";

const mode = fileURLToPath(new URL("../skills/poteto-mode/", import.meta.url));
const additionalContext = `Poteto mode for Codex. Use only native Codex planning and permitted native agents. Inherit model and effort. Ignore other hosts' orchestration instructions in pstack.
Skip simple questions and mechanical edits. Before engineering decisions, read ${mode}principles.md and only the matching SKILL.md files in full. Reassess as the task changes. Give workers ${mode}worker.md and only their relevant principle paths.
For substantial work use ${mode}playbooks/ or ../figure-it-out/SKILL.md relative to the mode directory if none fits. Follow one workflow. After compaction, recover missing guidance and resume unfinished checks. Verify the result and respect project rules and approvals.`;

console.log(JSON.stringify({
  hookSpecificOutput: { hookEventName: "UserPromptSubmit", additionalContext },
}));

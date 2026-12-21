import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * @param {{sessionKind: string, on: (name: "before_agent_start",
 *   handler: (event: {systemPrompt: string}) => {systemPrompt: string, systemPromptCache: "stable"},
 *   options: {previewSafe: boolean}) => void}} pi
 */
export default function pstack(pi) {
  const file = pi.sessionKind === "worker" ? "worker.md" : "SKILL.md";
  const path = fileURLToPath(new URL(`../skills/poteto-mode/${file}`, import.meta.url));
  const instructions = readFileSync(path, "utf8")
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
    .trim();

  // Conversation history can be compacted. The system prompt is rebuilt for each turn.
  pi.on(
    "before_agent_start",
    ({ systemPrompt }) => ({
      systemPrompt: `${systemPrompt}\n\npstack (${path})\n${instructions}`,
      systemPromptCache: "stable",
    }),
    { previewSafe: true },
  );
}

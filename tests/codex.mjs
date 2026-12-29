import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const home = realpathSync(mkdtempSync(join(tmpdir(), "pstack codex ")));
/** @param {string} path */
const read = path => JSON.parse(readFileSync(path, "utf8"));
/** @param {string[]} args */
function plugin(...args) {
  return JSON.parse(execFileSync("codex", ["plugin", ...args, "--json"], {
    cwd: home, env: { ...process.env, CODEX_HOME: home }, encoding: "utf8",
  }));
}

try {
  plugin("marketplace", "add", root);
  const { installedPath, version } = plugin("add", "pstack@pstack");
  assert.equal(version, read(join(root, "plugin.json")).version);
  const config = read(join(installedPath, "plugin.json")).extensions["com.openai"];
  const [entry] = read(join(installedPath, config.hooks)).hooks.UserPromptSubmit;
  const [hook] = entry.hooks;
  const command = hook.command.replace("${PLUGIN_ROOT}", installedPath);
  const mode = join(installedPath, "skills", "poteto-mode");
  const playbooks = join(mode, "playbooks");
  const guidance = ["principles.md", "worker.md"];
  for (const file of guidance) {
    const source = join(root, "skills", "poteto-mode", file);
    assert.equal(readFileSync(join(mode, file), "utf8"), readFileSync(source, "utf8"));
  }
  assert.match(readFileSync(join(playbooks, "feature.md"), "utf8"), /Feature/);
  for (const prompt of ["Initial request", "Continue after compaction"]) {
    const { hookSpecificOutput } = JSON.parse(execFileSync("sh", ["-c", command], {
      cwd: home, input: JSON.stringify({ prompt }), encoding: "utf8",
    }));
    assert.equal(hookSpecificOutput.hookEventName, "UserPromptSubmit");
    assert(hookSpecificOutput.additionalContext.includes(playbooks));
    for (const file of guidance) assert(hookSpecificOutput.additionalContext.includes(join(mode, file)));
    assert(!hookSpecificOutput.additionalContext.includes(prompt));
  }
  console.log("PASS: installed pstack and checked both prompt reminders");
} finally {
  rmSync(home, { recursive: true, force: true });
}

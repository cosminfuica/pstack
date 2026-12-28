import assert from "node:assert/strict";
import { mkdtempDisposable } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createInterface } from "node:readline";
import { Readable } from "node:stream";

const root = resolve(import.meta.dir, "..");
await using home = await mkdtempDisposable(join(tmpdir(), "pstack-"));
const agent = join(home.path, "agent");
const env = {
  PATH: process.env.PATH,
  HOME: home.path,
  OMO_CODING_AGENT_DIR: agent,
  PI_OFFLINE: "1",
  PI_TELEMETRY: "0",
};

// Keep the real OmO loader and compactor. Only the model runs on a fixture.
/** @type {{role: string, content: string}[][]} */
const requests = [];
using provider = Bun.serve({
  hostname: "127.0.0.1",
  port: 0,
  async fetch(request) {
    const body = await request.json();
    assert(body && typeof body === "object" && "messages" in body && Array.isArray(body.messages));
    requests.push(body.messages);
    const reply = {
      id: "local",
      object: "chat.completion.chunk",
      model: "fixture",
      choices: [{ index: 0, delta: { role: "assistant", content: "Local reply." }, finish_reason: "stop" }],
    };
    return new Response(`data: ${JSON.stringify(reply)}\n\ndata: [DONE]\n\n`, {
      headers: { "content-type": "text/event-stream" },
    });
  },
});
const local = {
  api: "openai-completions",
  baseUrl: `${provider.url}v1`,
  apiKey: "fixture",
  models: [{ id: "fixture", contextWindow: 200000 }],
};
await Bun.write(join(agent, "models.json"), JSON.stringify({ providers: { local } }));
await Bun.$`omo install ${root}`.cwd(home.path).env(env);

await using omo = Bun.spawn(
  [
    "omo",
    "--offline",
    "--mode",
    "rpc",
    "--model",
    "local/fixture",
    "--no-tools",
    "--no-context-files",
    "--omo-senpi-memory-disabled",
    "--omo-senpi-device-service-disabled",
    "--omo-senpi-native-badge-disabled",
  ],
  { cwd: home.path, env, stdin: "pipe", stdout: "pipe", stderr: "inherit", timeout: 60000 },
);
const events = createInterface({ input: Readable.fromWeb(omo.stdout) })[Symbol.asyncIterator]();
/**
 * @param {"get_commands" | "prompt" | "compact"} type
 * @param {string} [message]
 */
async function rpc(type, message) {
  omo.stdin.write(`${JSON.stringify({ type, message })}\n`);
  await omo.stdin.flush();
  for (;;) {
    const line = await events.next();
    assert(!line.done, `OmO stopped during ${type}`);
    const event = JSON.parse(line.value);
    if (event.type === "response" && event.command === type) {
      assert(event.success, event.error);
      if (type !== "prompt") return event.data;
    }
    if (event.type === "agent_end" && type === "prompt") return;
  }
}

const { commands } = await rpc("get_commands");
const loaded = new Map();
for (const command of commands) {
  if (command.source === "skill") loaded.set(command.name, command.filePath);
}
const principles = [];
for (const file of new Bun.Glob("skills/*/SKILL.md").scanSync({ cwd: root })) {
  const path = join(root, file);
  const [, yaml] = (await Bun.file(path).text()).split(/^---\r?$/m);
  assert(yaml);
  const meta = Bun.YAML.parse(yaml);
  assert(meta && typeof meta === "object" && "name" in meta && typeof meta.name === "string", path);
  assert.equal(loaded.get(`skill:${meta.name}`), path);
  if (file.startsWith("skills/principle-")) {
    assert("disable-model-invocation" in meta && meta["disable-model-invocation"] === true, path);
    principles.push(path);
  }
}
const mode = join(root, "skills/poteto-mode");
const index = await Bun.file(join(mode, "principles.md")).text();
const links = Array.from(index.matchAll(/\]\(([^)]+)\)/g), match => resolve(mode, match[1]));
assert.deepEqual(links.sort(), principles.sort(), "Route every installed principle exactly once");
const path = join(mode, "SKILL.md");
const [, , body] = (await Bun.file(path).text()).split(/^---\r?$/m);
assert(body);

/** @param {string} message */
async function turn(message) {
  const start = requests.length;
  await rpc("prompt", message);
  const messages = requests.at(-1);
  assert(messages && requests.length > start, "OmO made no provider request");
  const system = messages.filter((m) => ["system", "developer"].includes(m.role));
  const prompt = system.map((m) => m.content).join("\n");
  assert.equal(prompt.split(path).length - 1, 1, "Expected one installed router");
  assert(prompt.includes(body.trim()), "Missing installed skill body");
  return JSON.stringify(messages);
}

await turn("Start a new project.");
const first = await turn("$poteto-mode ORIGINAL_TASK");
assert(first.includes("ORIGINAL_TASK"));
await turn("Background ".repeat(12000));
await turn("large context ".repeat(16000));
const compacted = await rpc("compact");
assert(compacted.summary);
const resumed = await turn("Continue.");
assert(!resumed.includes("ORIGINAL_TASK"), "Initial turn still in context");
console.log("PASS: OmO kept the installed pstack router after compacting away the first turn.");

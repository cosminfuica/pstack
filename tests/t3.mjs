import assert from "node:assert/strict";
import { mkdtempDisposable } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { t3Targets } from "../skills/poteto-mode/scripts/t3-targets.mjs";

await using home = await mkdtempDisposable(join(tmpdir(), "pstack-t3-"));
const agent = join(home.path, "agent");
process.env.HOME = home.path;
process.env.OMO_HOME = home.path;
process.env.OMO_CODING_AGENT_DIR = agent;
process.env.PI_TELEMETRY = "0";
const local = {
  api: "openai-completions",
  baseUrl: "http://127.0.0.1:1",
  apiKey: "fixture",
  models: ["parent", "research", "design"].map(id => ({ id, reasoning: true })),
};
await Bun.write(join(agent, "models.json"), JSON.stringify({ providers: { local } }));
await Bun.write(join(home.path, "omo.json"), JSON.stringify({
  agents: { explore: { models: [{ model: "local/research", reasoning: "medium" }] } },
  categories: {
    deep: { models: [{ model: "local/parent", reasoning: "high" }] },
    quick: { models: [{ model: "local/research", reasoning: "low" }] },
    architect: { models: [{ model: "local/design" }, { model: "local/parent" }] },
  },
}));

const models = [
  { id: "local/parent", options: [{ id: "thinking", values: ["high", "xhigh"] }] },
  { id: "local/research", options: [{ id: "thinking", values: ["medium"] }] },
];
const catalog = {
  inheritedProviderInstanceId: "my-omo",
  inheritedModel: "local/parent",
  inheritedOptions: [{ id: "thinking", value: "xhigh" }],
  providers: [
    { providerInstanceId: "other", canRunChildTask: true, models: [{ id: "local/design" }] },
    { providerInstanceId: "my-omo", canRunChildTask: true, models },
  ],
};

const targets = await t3Targets(catalog);
assert.deepEqual(targets["agent:explore"], {
  providerInstanceId: "my-omo", model: "local/research", options: { thinking: "medium" },
});
assert.deepEqual(targets["category:deep"], {
  providerInstanceId: "my-omo", model: "local/parent", options: { thinking: "high" },
});
assert.equal(targets["category:quick"], undefined, "Unsupported effort must not inherit");
assert.equal(targets["category:architect"], undefined, "No provider switch or second choice");
assert.equal(targets["agent:not-registered"], undefined);
console.log("PASS: T3 uses the OmO agent or category model and effort on the same instance.");

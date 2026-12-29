import { createInterface } from "node:readline";
import { Readable } from "node:stream";

// Ask OmO's task resolver without a prompt or a worker.
async function routes() {
  await using omo = Bun.spawn(
    [
      "omo", "--offline", "--mode", "rpc", "--no-session", "--no-context-files",
      "--omo-senpi-memory-disabled", "--omo-senpi-device-service-disabled",
      "--omo-senpi-native-badge-disabled",
    ],
    { env: process.env, stdin: "pipe", stdout: "pipe", stderr: "inherit", timeout: 15000 },
  );
  const request = { id: "pstack", type: "extension_request", name: "omo.modelRouting.resolve" };
  omo.stdin.write(`${JSON.stringify(request)}\n`);
  await omo.stdin.flush();
  const events = createInterface({ input: Readable.fromWeb(omo.stdout) });
  let rows;
  for await (const line of events) {
    const event = JSON.parse(line);
    if (event.type !== "response" || event.id !== request.id) continue;
    // Closing stdin before the reply retires the RPC owner.
    omo.stdin.end();
    if (!event.success) throw new Error(event.error);
    if (event.data.schemaVersion !== 1 || !Array.isArray(event.data.rows)) {
      throw new Error(event.data.message ?? "Unsupported OmO routing response");
    }
    rows = event.data.rows;
  }
  if (await omo.exited !== 0 || !rows) throw new Error("OmO route lookup failed");
  return rows;
}

/**
 * @typedef {{id: string, options?: {id: string, values: string[]}[]}} Model
 * @typedef {{providerInstanceId: string, canRunChildTask: boolean, models: Model[]}} Provider
 * @param {{inheritedProviderInstanceId: string, providers: Provider[]}} catalog
 */
export async function t3Targets(catalog) {
  const providerInstanceId = catalog.inheritedProviderInstanceId;
  const provider = catalog.providers.find(p => p.providerInstanceId === providerInstanceId);
  if (!provider?.canRunChildTask) throw new Error("T3 cannot delegate on the current provider");

  /** @type {Record<string, {providerInstanceId: string, model: string, options: {thinking?: string}}>} */
  const targets = {};
  for (const { kind, name, effective, variant } of await routes()) {
    if (!effective) continue;
    const model = provider.models.find(m => m.id === effective);
    if (!model) continue;
    const thinking = model.options?.find(option => option.id === "thinking");
    if (variant && !thinking?.values?.includes(variant)) continue;
    targets[`${kind}:${name}`] = {
      providerInstanceId,
      model: model.id,
      options: variant ? { thinking: variant } : {},
    };
  }
  return targets;
}

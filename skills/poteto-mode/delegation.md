# Delegation in OmO

Delegate only when the user, a skill or the active workflow explicitly calls for it and the session permits it. A technique alone does not start a team. Keep the existing workflow in charge. Honor explicit user constraints.

## Select one route

Choose by assignment, not by parent model or T3 role. The current tool schema, route descriptions and workflow gates take precedence over these examples.

| Assignment | OmO `category` | OmO `subagent_type` | T3 `role` |
|---|---|---|---|
| Trace code, history or library docs, `how`, `recall` | | `explore` | `research` |
| Mechanical change | `quick` | | `implementation` |
| Contained implementation | `unspecified-low` | | `implementation` |
| One fix that needs an end-to-end trace | `deep` | | `implementation` |
| Substantial work across modules without a specialist | `unspecified-high` | | `implementation` |
| Design across subsystems | `architect` | | `design` |
| UI implementation | `visual-engineering` | | `implementation` |
| Routine prose | `unspecified-low` | | `general` |
| Review, `interrogate`, comment review, independent judge | | `omo-native-code-reviewer` | `review` |
| Gate review required by the workflow | | `omo-native-gate-reviewer` | `review` |
| Exercise the actual product | | `omo-native-qa-executor` | `test` |

`swarm` routes each slice by its work. `arena` routes each candidate by the artifact and the judge by review. Use a gate reviewer only when the current workflow requires one.

## Dispatch once

**Native OmO.** Prefer `task` when the host allows it. Pass one available `category` or `subagent_type`, never both. Supply the required brief, description and task summary. Follow the host's background rules. Omit `model`. OmO owns model, effort and fallback.

**OmO inside T3 Code.** When T3 requires `delegate_task`, use it even if `task` is visible. T3 runs the child, not the native agent prompt. Use OmO's route for the model and effort:

1. Follow T3's `orchestrator_capabilities` call limits. Reuse its result for the thread. If the first call is still due, capture it in JS eval:

   ```js
   const capabilities = await tool["mcp__t3-code__orchestrator_capabilities"]({});
   const catalog = JSON.parse(capabilities.text);
   ```

   Check that the inherited provider instance is the current OmO instance. If you already called the tool directly, use that result as `catalog` instead.
2. In the project directory, load [t3-targets.mjs](scripts/t3-targets.mjs) by its absolute installed path. This reads OmO's routes without a model turn. Resolve once per batch. For example, for exploration:

   ```js
   const { t3Targets } = await import("<absolute poteto-mode directory>/scripts/t3-targets.mjs");
   const targets = await t3Targets(catalog);
   print(targets["agent:explore"]);
   ```

3. Look up `agent:<subagent_type>` or `category:<category>` for each assignment. Pass the entire result as `target` alongside the matching T3 `role`, even if only the effort differs. Include the specialist's instructions in `task`. Keep OmO-only fields out of the T3 payload. Use T3's isolation option for a separate checkout.
4. If the lookup fails or the key is absent, stop that dispatch. Never drop `target`, switch providers, pick a fallback or try another dispatcher to get past a missing route.

On either host, report unavailable routes. If a local pass is permitted, label it as such. Independent reviews, races and parallel runs require independent results.

## Hand off and collect

Give each worker the absolute path to [worker.md](worker.md), goal, inputs, scope, write boundaries, relevant skill or playbook path, acceptance checks and expected evidence. For each decision it owns, pair the decision with the matching absolute `SKILL.md` path from [the index](principles.md). Resolve paths on the worker's host. Include the exact base and only the uncommitted changes it needs. Follow the tool's completion notifications. Verify the result before relying on it.

When T3 reports `executedModel` on completion, flag any difference from the requested target. Do not poll or relaunch the task.

# Delegation in OmO

Only delegate when the user, a skill or the active workflow explicitly calls for it and the session permits it. A reference to a technique does not start a team. Keep an existing workflow in charge. Never choose a model, provider, reasoning level or fallback.

## Select one route

Check the current tool schema and available routes. The host's delegation rules take precedence.

- **OmO `task`:** choose one available `category` or `subagent_type`, never both. Use the required brief, description and task summary. Run in the background when required. Omit the `model` field entirely.
- **T3 Code:** when the host requires `delegate_task`, check `orchestrator_capabilities` as instructed. Choose its matching `role`, omit `target` and use the host's isolation option for a separate checkout. Do not send OmO `task` parameters to T3.
- **Unavailable route:** report the missing capability. Do not switch providers or launch another dispatcher. If the task permits a local pass, label it as such. Independent reviews, races and parallel runs require actual independent results.

| Assignment | OmO `category` | OmO `subagent_type` | T3 `role` |
|---|---|---|---|
| Trace code or history, `how`, `recall` | | `explore` | `research` |
| External library research | | `librarian` | `research` |
| Implementation or focused bug fix | `deep` | | `implementation` |
| Mechanical change | `quick` | | `implementation` |
| Design across subsystems | `architect` | | `design` |
| UI implementation | `visual-engineering` | | `implementation` |
| Prose | `writing` | | `general` |
| Review, `interrogate`, comment review, independent judge | | `omo-native-code-reviewer` | `review` |
| Exercise the actual product | | `omo-native-qa-executor` | `test` |

`swarm` routes each slice by its work. `arena` routes each candidate by the artifact and the judge by review. Use a gate reviewer only when the current workflow requires one.

## Hand off and collect

Give each worker the absolute path to [worker.md](worker.md), goal, inputs, scope, write boundaries, relevant skill or playbook path, acceptance checks and expected evidence. Include the exact base and any necessary uncommitted changes. Follow the tool's completion notifications. Verify the result before relying on it.

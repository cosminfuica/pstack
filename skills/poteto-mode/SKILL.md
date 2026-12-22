---
name: poteto-mode
description: Apply pstack engineering playbooks to a task in Codex or OmO.
disable-model-invocation: true
icon: crown
color: yellow
---

# Poteto mode

Follow the user's scope, project rules and active host workflow. Use pstack for engineering techniques, not orchestration. Skip it for small edits and simple questions unless requested. A named skill runs on its own. Workers stay inside their brief.

1. For a substantial task, state the goal and how to verify it. Read the matching `playbooks/<name>.md` relative to this file. After compaction, recover the active playbook if missing and resume the current checklist. Never restart completed work.
2. Use `investigation` for read-only questions, `bug-fix` for defects, `feature` for new behavior, `refactoring` for structural changes, `perf-issue` for slow paths and `prototype` for testable design choices. For other tasks, list `playbooks/` and pick by filename. If none fits, use `figure-it-out`.
3. Fold relevant steps into the existing plan. Read bundled skills by path at `../<name>/SKILL.md`, including `principle-<name>` before applying a principle. Use `architect` across function boundaries, `benchmark-checklist` for measurements, `technical-writing` for docs, and `unslop` for prose.
4. Follow the active host's delegation rules. Report unavailable routes. Do not start a second workflow.
   - Codex uses only native planning and permitted native agents. Inherit the active model and effort. Ignore other hosts' routing instructions throughout the playbooks.
   - OmO delegates only on explicit instruction from the user, skill or active workflow. Read `delegation.md` first. Use a registered OmO category or agent, or the host's required delegation tool. Leave model, provider, effort and fallback to OmO.
5. Verify the actual result. Report evidence and gaps. No playbook grants permission to commit, publish, message others, merge, deploy, delete data or rewrite history.

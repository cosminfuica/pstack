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
4. Follow the host's delegation rules. Identify the host by the running agent, not the model name. Do not start a second workflow.
   - In OmO, including OmO inside T3 Code, read [delegation.md](delegation.md) before delegating. Pick a registered category or agent for each assignment. Use native `task` where allowed. When T3 requires `delegate_task`, pass OmO's resolved target. A T3 role alone inherits the parent model.
   - In Codex, use only native planning and permitted native agents. Inherit the active model and effort. Ignore other hosts' routing instructions throughout the playbooks.
5. Verify the actual result. Report evidence and gaps. No playbook grants permission to commit, publish, message others, merge, deploy, delete data or rewrite history.

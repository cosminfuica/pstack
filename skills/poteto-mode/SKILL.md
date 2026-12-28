---
name: poteto-mode
description: Apply pstack engineering playbooks to a task in Codex or OmO.
disable-model-invocation: true
icon: crown
color: yellow
---

# Poteto mode

Follow the user's scope, project rules and active host workflow. A named skill runs on its own. For a simple question or mechanical edit with no engineering choice, skip the index and playbook even when Poteto is named. Reassess if the work grows.

1. Before planning or making an engineering decision, read [principles.md](principles.md) beside this file. Match the current decision and read only the matching `SKILL.md` files in full before acting. Recheck the index when the task, evidence or complexity changes. After compaction, recover missing guidance for the next decision and resume the current checklist.
2. Use `investigation` for read-only questions, `bug-fix` for defects, `feature` for new behavior, `refactoring` for structural changes, `perf-issue` for slow paths and `prototype` for testable design choices. For other tasks, list `playbooks/` and pick by filename. If none fits, use `figure-it-out`.
3. For substantial work, state the goal and how to verify it. Read the matching `playbooks/<name>.md` and fold its steps into the existing plan. Read `../<name>/SKILL.md` for `architect` across function boundaries, `benchmark-checklist` for measurements, `technical-writing` for docs and `unslop` for prose.
4. Follow the host's delegation rules. Identify the host by the running agent, not the model name. Do not start a second workflow. Give each worker [worker.md](worker.md) and only the principle paths for its own decisions, not the parent transcript. Workers follow that brief instead of restarting this router.
   - In OmO, including OmO inside T3 Code, read [delegation.md](delegation.md) before delegating. Pick a registered category or agent for each assignment. Use native `task` where allowed. When T3 requires `delegate_task`, pass OmO's resolved target. A T3 role alone inherits the parent model.
   - In Codex, use only native planning and permitted native agents. Inherit the active model and effort. Ignore other hosts' routing instructions throughout the playbooks.
5. Verify the actual result. Report evidence and gaps. No playbook grants permission to commit, publish, message others, merge, deploy, delete data or rewrite history.

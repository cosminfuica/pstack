---
name: poteto-help
description: Explain how to use pstack in OmO or choose a skill or playbook for a task.
disable-model-invocation: true
---

# Poteto help

Answer help questions without starting the work. Give one example in the user's terms. If the user asked for work instead, follow [Poteto mode](../poteto-mode/SKILL.md).

- For installation, updates, duplicate skills or compaction, use [the OmO guide](../../docs/harness/omo.md). OmO supplies the active tools, models and reasoning levels. `setup-pstack` only checks installation.
- For a task, read [Poteto mode](../poteto-mode/SKILL.md) and the matching file in [playbooks](../poteto-mode/playbooks/). Playbooks run through Poteto mode, not as commands.
- For a narrower request, look up the sibling skills by description and read the one you recommend. For example, `how` explains mechanics, `why` finds intent, `blast-radius` checks callers, and `interrogate` verifies review findings without applying fixes.
- For a principle, read the matching `../principle-<name>/SKILL.md` and explain the decision it changes.

Use `$` followed by the skill's frontmatter `name` in clients with skill expansion. Otherwise name the installed file and ask the agent to read it. Link to the corresponding file under `https://github.com/cosminfuica/pstack/blob/main/`.

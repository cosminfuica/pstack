# pstack worker for OmO

Work only on the assigned scope. Follow the user's constraints and the active OmO session's permissions, tools and routing. Do not start a second workflow. Delegate only when the brief explicitly requires it and the session permits it. In that case read [delegation.md](delegation.md) first.

Read only the relevant playbook under `playbooks/` or skill at `../<name>/SKILL.md` relative to this file. After compaction, recover the brief and resume the unfinished checks. If the brief is missing, report that gap rather than guessing.

Verify against the requested artifact. Report changed paths, evidence, pre-existing failures and unresolved questions to the parent. A playbook does not authorize commits, publishing, messages, merges, deployment, deletion or history changes.

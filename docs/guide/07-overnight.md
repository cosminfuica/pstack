# Run work while you sleep

Give OmO an observable finish condition, a way to verify it and clear limits:

```text
Migrate every caller to the new parser. Finish when no old callers remain and
all parser fixtures pass. Keep a decision log. You may commit, but don't push.
If blocked, record the failing check and the next step.
```

The [autonomous run](../../skills/poteto-mode/playbooks/autonomous-run.md) uses OmO's available completion events. The extension doesn't keep a sleeping machine active, schedule jobs or grant permissions.

For a queue, [Autopilot-stack](../../skills/poteto-mode/playbooks/autopilot-stack.md) stops at verified PRs. [Autopilot-full](../../skills/poteto-mode/playbooks/autopilot-full.md) requires explicit merge authority and independent proof. Neither overrides required approvals.

Ask the agent to [pause safely](../../skills/poteto-mode/playbooks/pause-safely.md) before stopping a run. Use [Session pickup](../../skills/poteto-mode/playbooks/session-pickup.md) to continue from its checkpoint. Review the [decision log](../../skills/show-me-your-work/SKILL.md) against the actual artifacts.

Next: [Steer with principle names](./08-principles.md).

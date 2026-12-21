### Autonomous run

**You own the exit condition. Define done, then drive to it without stopping.**

1. State the exit condition as a checkable predicate before the first iteration (tests green, repro fixed, all N PRs merged, pixel-diff zero).
2. Use OmO's goal and completion mechanisms. Use the host's PR watcher for PRs, task notifications for workers and a monitor for observable local events. When all remaining work depends on a subscribed result, end the turn. Do not poll.
3. Make the smallest change the evidence justifies and verify it against the predicate. Undo only your own unsuccessful attempts. Commit only when authorized.
   Sequence the work via the **sequence-verifiable-units** principle skill, verifying each unit before the next instead of batching checks at the end.
4. Resolve in-scope issues that block the goal. Report unrelated findings separately. Stop for required approvals, genuine product decisions or a concrete blocker. Unattended operation does not confer additional permissions.
5. Checkpoint every iteration via the **show-me-your-work** skill, a row for what changed and whether the predicate moved.
6. Stop when the predicate is met. A plateau is not a stop, so keep going and pivot your approach to push past it. Surface a genuine dead end rather than spinning, and never relax the predicate to declare victory.

**Reply:** the exit condition, iterations run, what landed, what was discarded, final predicate state.

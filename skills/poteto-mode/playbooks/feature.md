### Feature

1. Trace the affected subsystem and its callers. Define the user-visible result and the check that proves it.
2. Use `architect` before crossing a function boundary. Name the data shape and its owner before adding logic. Compare competing designs with `arena` when the choice affects the contract.
3. Identify blocking prerequisites, independent work, shared writes and the smallest safe split. Keep coupled changes with one owner.
4. Delegate implementation through [OmO](../delegation.md) when the active workflow calls for it. Give the implementer the affected paths, contract and acceptance checks. Update every consumer of a changed interface.
5. Inspect the diff. Verify each unit on the actual target and run the relevant regression checks. An inconclusive result is not a pass.
6. If the design remains contested, use `interrogate`. Only follow [Opening a PR](opening-a-pr.md) when authorized.

**Reply:** what changed, why, evidence and open decisions.

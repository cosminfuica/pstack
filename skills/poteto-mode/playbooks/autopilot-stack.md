### Autopilot-stack

Run the Autopilot-full playbook, but do not merge.

1. **In place of step 5, stop at verified.** Hand back each PR once verified and green at its current head. Include the no-merge rule in every brief and resume note. No pushes after handoff without permission.
2. **Stack only dependent changes.** Base each dependent PR on its parent branch. After a parent head changes, check the resulting stack and follow [Shipping](shipping.md) step 3 for verification. Restack only with permission.

**Reply:** list each PR with its verdict, in place of what merged.

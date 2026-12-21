### Autopilot-full

1. Confirm the queue, approval boundaries, and which PRs may merge. A plan request is not authority to execute. Leave excluded PRs alone.
2. Assign one owner per independent PR through [OmO](../delegation.md). Record the base, branch, owner, head and evidence in `show-me-your-work`. Keep the record outside disposable checkouts. Open authorized PRs through [Opening a PR](opening-a-pr.md).
3. Base independent work on trunk. Isolate concurrent edits. Review each diff, run repository checks and exercise the real behavior before reporting a head ready. Follow [Babysit](babysit.md) for CI and review.
4. Have independent reviewers verify the code-ready head through `swarm`. Check the evidence yourself. Block on failed gates, user-visible regressions, incorrect docs or missing proof. Recheck changed behavior, resolved conflicts and affected dependencies on new heads. Report pre-existing problems separately.
5. Follow [Shipping](shipping.md) only for authorized, independently verified PRs. If trunk moves, check the merge result for affected callers, dependencies, lockfiles and CI changes. Resolve overlapping work in order, not through competing pushes.
6. Audit receipts at each completion or wake. Never waive a gate or bypass a required approval. Use OmO's completion and watch tools. Recover failed work from the recorded head and evidence before reassigning it.
7. On a stop request, halt writes and notify active owners through the session's allowed controls. Record the last verified state.

**Reply:** PR links, current heads, verification, completed merges, unresolved approvals and trail paths.

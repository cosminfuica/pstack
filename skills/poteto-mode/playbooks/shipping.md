### Shipping

1. Confirm merge authority for the named PRs. Use the session's PR tools or OmO's `github` skill. Obtain an independent verdict per PR through [OmO](../delegation.md). Compare parent and head on the real target. Record the verifier, SHA, evidence and `PASS`, `PASS+NOTES` or `FAIL`. A green build or an author report does not replace independent verification.
2. Walk the stack from the lowest unmerged PR. Stop at the first missing or failing verdict. Only the contiguous verified group can land.
3. Check current heads, bases, approvals and CI. Compare `git patch-id` with the verified patch after restacking. Rerun affected checks and review changes. If equivalence is uncertain or the base changed behavior, obtain a new verdict.
4. Merge one PR at a time, bottom first. Require the verified head SHA and intended base. Read back the merged state and target branch. A queued PR has not landed.
5. Use the session's PR watcher for pending merges. Avoid branch changes while queued. After a merge, check the next PR's base and head. Only retarget or restack with permission. Recheck step 3 before continuing.
6. Stop at the last verified PR. Report what landed, its evidence, and the next gap.

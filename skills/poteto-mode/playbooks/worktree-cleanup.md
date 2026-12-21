### Worktree and simulator cleanup

1. Record `df -h /` and `git worktree list --porcelain`. For each registered path, check disk use, branch, merge base, PR state, uncommitted changes, untracked and ignored files. Use the repository's actual target branch.
2. Check active and pinned OmO sessions and delegated tasks for each candidate. Include sibling worktrees used for investigations or verification. If you cannot establish ownership or activity, hold the candidate.
3. Present the proposed removals and risks. An apparently merged branch is not permission to discard files. Preserve active, pinned, dirty and uncertain trees. Require explicit authorization before deletion.
4. Remove only approved clean worktrees with `git worktree remove`. If Git refuses, report why. Keep branch refs. Do not force removal or recursively delete leftovers.
5. Treat simulator and cache cleanup as separate opt-in actions. Inventory exact targets and get approval first.
6. Re-list worktrees and disk use. Report reclaimed space, removed paths and the reason for each hold.

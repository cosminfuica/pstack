### Bug fix

**You own this task. Plan, review, verify.** Route delegated investigation and fixes through [OmO](../delegation.md).

Be scientific. Every shipped line traces to runtime evidence. Belt-and-suspenders that "might help" is a hypothesis, not a fix. It does not ship. When evidence refutes a hypothesis, revert what it motivated. The smallest change the evidence justifies ships, nothing more.

1. Reproduce the problem on the actual target with the session's tools. If it won't reproduce directly, synthesize the trigger, tighten conditions or instrument it. Ask the user only after identifying a specific missing prerequisite.
2. Trace the subsystem and use `why` for regression history. List competing causes. Run the experiment that rules out the most candidates. Instrument unclear state and confirm the surviving mechanism at runtime.
3. If the fix crosses a function boundary, use `architect` first. Scope the fix to the proven cause.
4. Verify on the same surface. The original repro now passes. "Inconclusive" or wrong-surface is not a pass. Flag it. Unit tests show branch behavior, not bug absence.
5. When a local regression test is practical, use `tdd` to show failure before the fix and success after it.
6. Run **Opening a PR** only if authorized.

**Reply:** what was broken, root cause, fix, how you verified. Paste failing-then-passing repro output verbatim.

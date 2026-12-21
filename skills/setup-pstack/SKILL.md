---
name: setup-pstack
description: Check the OmO installation of pstack without changing settings.
disable-model-invocation: true
---

# Check pstack in OmO

1. Run `omo list`. Look for one pstack package. Check for an older package, a local `poteto-mode` override or an instruction pointing at a different checkout.
2. Check whether the session's system instructions include Poteto mode from the same package. A skill loaded only in chat does not survive compaction. Report a disabled extension or a stale session separately from a missing package.
3. For installation or migration, use [the OmO guide](../../docs/harness/omo.md). Report the smallest correction. Leave files alone.

OmO owns model selection, reasoning effort and fallback. There is no pstack model configuration step.

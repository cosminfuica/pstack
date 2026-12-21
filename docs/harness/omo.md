# Install and check pstack in OmO

## Replace an older installation

1. Run `omo list` and `omo config agent-dir --json`. The default agent directory is `~/.omo/agent`.
2. If you have the upstream Git package, preserve any local edits before running `omo remove git:github.com/backnotprop/pstack`. If you installed it by path, remove that registration instead.
3. Move any personal `skills/poteto-mode/` wrapper outside the skill search paths. Keep it as a backup. Remove only the obsolete pstack wrapper instructions from your `AGENTS.md`. Keep your workflow and approval rules.
4. Install one source below. Start a new session. Existing sessions can retain earlier instructions.

## Choose one source

For the published fork:

```sh
omo install git:github.com/cosminfuica/pstack
```

For development, run this from the checkout instead:

```sh
omo install "$PWD"
```

The local install reads the checkout in place. Do not register both sources. To limit installation to a project, use `omo install -l` with the source in a trusted project.

## Check the active session

Run `omo list` to check the package source. In a new session, ask which pstack path supplied the system instructions. It should end in `skills/poteto-mode/SKILL.md` under that source. `$setup-pstack` is an optional read-only diagnostic, not a configuration wizard.

OmO keeps the first match for duplicate skill names. To coexist with other skill packs, this fork registers `$pstack-tdd`, `$pstack-teach` and `$pstack-create-verification-skill`. Their directories keep the original short names for relative links. The router reads bundled files by path.

If the package is listed but the instructions are absent, check for disabled extensions, a package filter or project trust restrictions. Copying `skills/` alone or running with extensions disabled cannot provide persistence.

## What survives compaction

OmO discovers `extensions/` and `skills/` at the package root. The `before_agent_start` hook appends the bundled router to the current system prompt. It does not depend on the summary retaining a previous skill read. A worker session gets `worker.md` instead. For hosts that don't mark child sessions as workers, the parent also supplies that file in the brief.

The router tells the agent to recover a missing playbook and resume the existing checklist. It does not preserve arbitrary chat history. Keep long-run evidence in a [decision log](../../skills/show-me-your-work/SKILL.md).

## Run the regression check

With OmO and Bun on your path, run this from the checkout:

```sh
bun tests/omo.mjs
```

The check installs the checkout in a temporary home. It uses OmO's RPC interface and a loopback model fixture. It verifies that compaction removed the original skill request and that the next provider request still contains the installed router exactly once. No account or model configuration is needed.

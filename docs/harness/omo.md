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

## Check delegation in T3 Code

1. Start a new T3 thread with the OmO provider. Choose a parent model that differs from your OmO `explore` route.
2. Ask: `Use Poteto. Delegate one read-only exploration of this repository. Name the entry point and cite the file.`
3. Check the completed child's model and thinking level against `explore`, not against the parent. Two routes can intentionally use the same model.

T3's `research` role alone inherits the parent's model. When T3 requires `delegate_task`, the [routing helper](../../skills/poteto-mode/scripts/t3-targets.mjs) asks `omo` on your path for `omo.modelRouting.resolve` in the project directory. It sends no prompt. It returns targets only for models and effort levels advertised on the current T3 provider instance. If a target is missing, check the OmO version, project settings and T3 catalog.

T3 still owns the child thread, isolation and completion. A T3 child gets the assigned brief, not the native agent's system prompt or fallback chain. Outside T3, native OmO `task` handles those directly.

## What survives compaction

OmO discovers `extensions/` and `skills/` at the package root. The `before_agent_start` hook appends the bundled router to the current system prompt. It does not depend on the summary retaining a previous skill read. A worker session gets `worker.md` instead. For hosts that don't mark child sessions as workers, the parent also supplies that file in the brief.

The router tells the agent to recover a missing playbook and resume the existing checklist. It does not preserve arbitrary chat history. Keep long-run evidence in a [decision log](../../skills/show-me-your-work/SKILL.md).

## Run the regression check

With OmO and Bun on your path, run this from the checkout:

```sh
bun tests/omo.mjs
bun tests/t3.mjs
```

The first check installs the checkout in a temporary home. It uses OmO's RPC interface and a loopback model fixture. It verifies that compaction removed the original skill request and that the next provider request still contains the installed router exactly once. The second check uses OmO's resolver with a test catalog to check T3 targets. Neither needs an account.

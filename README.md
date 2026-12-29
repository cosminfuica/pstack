# pstack for Codex and OmO

## Install in Codex

Use a recent Codex CLI and Node.js 18 or later.

```sh
codex plugin marketplace add cosminfuica/pstack --ref main
codex plugin add pstack@pstack
```

Review the [prompt hook](.codex-plugin/poteto.mjs) in Codex and trust it to enable Poteto on each prompt. Start a new chat. See the [Codex guide](docs/harness/codex.md) for migration, updates, and verification.

## Install in OmO

Poteto's engineering playbooks, packaged for OmO. The [extension](extensions/pstack.js) supplies the [Poteto instructions](skills/poteto-mode/SKILL.md) as part of the system prompt on every turn, including after context compaction. No separate wrapper, model setup or `AGENTS.md` rule is required.

Already using pstack? [Migrate the old installation first](docs/harness/omo.md#replace-an-older-installation).

```sh
omo install git:github.com/cosminfuica/pstack
```

Start a new OmO session. Describe the result you want and how to check it:

```text
The export writes duplicate rows after a retry. Reproduce it, fix it, and verify both paths. Don't commit.
```

Substantial tasks use the matching [playbook](skills/poteto-mode/playbooks/). Simple questions and small edits skip the full process. To use one skill directly, start a prompt with its name, for example `$how Where does the export retry?`

## What runs in OmO

- [Delegation](skills/poteto-mode/delegation.md) uses OmO's registered agents and categories. When [T3 Code](docs/harness/omo.md#check-delegation-in-t3-code) requires its own dispatcher, Poteto passes the model and effort that OmO resolves for the assignment.
- Only the short routing instructions load on every turn. Detailed playbooks and [skills](skills/) load on demand. Worker sessions receive [a smaller brief](skills/poteto-mode/worker.md).
- The extension reads its own bundled instructions. It doesn't write settings, change compaction or contact a service. Installing just the Markdown files skips the extension.

See the [OmO guide and regression check](docs/harness/omo.md) or [browse the playbook examples](docs/guide/README.md).

## Credits

Fork of [backnotprop/pstack](https://github.com/backnotprop/pstack), the standalone mirror of [Lauren Tan's pstack](https://github.com/cursor/plugins/tree/main/pstack). [Bro](https://github.com/backnotprop/bro) by backnotprop. [MIT license](LICENSE).

For other clients use the [upstream adapters](https://github.com/backnotprop/pstack/tree/main/docs/harness). The mirror's automation pack and plugin metadata are not OmO integrations.

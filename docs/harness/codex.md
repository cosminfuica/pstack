# Use pstack in Codex

Install the plugin with the [README commands](../../README.md#install-in-codex). Codex uses the root plugin manifest and the bundled skills. It does not load the OmO extension.

## Replace an older local marketplace

Check `codex plugin marketplace list`. If `pstack` points to a local wrapper, save any personal changes. Run `codex plugin marketplace remove pstack`, then install from GitHub. Update any personal instructions that point to the old copy. Keep your native Codex planning and approval rules.

## Check Poteto

1. Open `/hooks` in the Codex CLI. Review the pstack `UserPromptSubmit` command and trust it if you want automatic reminders.
2. Start a new chat. Ask which directory the Poteto prompt hook supplied. The path should end in `skills/poteto-mode/playbooks/` under the installed plugin.
3. Run `/compact`, then ask again. Each submitted prompt gets the reminder. The hook cannot restore lost conversation history or run during an uninterrupted turn.

The hook requires Node.js. It prints instructions and the installed paths without reading your prompt or changing settings. With the hook disabled, invoke `$pstack:poteto-mode` manually if that skill is enabled.

## Update

```sh
codex plugin marketplace upgrade pstack
codex plugin add pstack@pstack
```

Check hook trust after an update. Start a new chat to load the new version.

## Test a checkout

Run `node tests/codex.mjs` with Codex on your PATH. The test installs the checkout in a temporary Codex home and checks the installed hook without changing your trust settings.

# VS Code Agents Instructions

This file provides instructions for AI coding agents working with the VS Code codebase.

For detailed project overview, architecture, coding guidelines, and validation steps, see the [Copilot Instructions](.github/copilot-instructions.md).

## LiteLLM Agents Integration

This repository owns the native LiteLLM row in the Agents Customizations toolbar. The implementation is in `src/vs/sessions/contrib/sessions/browser/customizationsToolbar.contribution.ts`.

The sibling `claude-code-usage-tracker` repository owns the executable companion extension and budget script. The host must call `litellmUsageTrackerAgents.getStatus` and render its `--status-json`-compatible result. Do not move credential resolution or LiteLLM requests into VS Code.

Use the patched development build for live validation. Stock Code Insiders does not contain this row, even when the companion extension is installed.

For changes to this integration:

1. Preserve the hidden command contract with `vscode-agents-extension/extension.js` in `claude-code-usage-tracker`.
2. Run `npm run transpile-client` when compiled output is stale.
3. Run `./scripts/test.sh --run src/vs/sessions/contrib/sessions/test/browser/customizationsToolbar.test.ts`. The Electron test process may remain open after reporting success; stop it only after recording the passing result.
4. Install the companion VSIX into `~/.vscode-oss-dev/extensions`.
5. Enable `local.litellm-usage-tracker-agents` in `extensions.supportAgentsWindow` under the Code OSS Dev user settings.
6. Launch `./scripts/code.sh --agents`.
7. Verify the row is visible above Overview, returns a real payload, refreshes when selected, and causes extension-host activation for `litellmUsageTrackerAgents.getStatus`.

Do not treat source inspection, a compiled module, or a handler-only test as proof that the visible row works. Confirm the running host is the patched Code OSS Dev build, not `/Applications/Visual Studio Code - Insiders.app`.

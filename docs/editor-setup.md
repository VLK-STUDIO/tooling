# Editor and CLI

Install the recommended official oxc.oxc-vscode extension and use the repository's Node runtime. Build once after installation so the root wrapper configs can import the built package. pnpm check builds that prerequisite automatically.

.vscode/settings.json selects local node_modules/oxlint/bin/oxlint and node_modules/oxfmt/bin/oxfmt, uses system Node, enables config discovery and on-type linting, and sets safe_fix. The extension and CLI discover oxlint.config.ts and oxfmt.config.ts; config paths and unused-suppression severity are not independently overridden in the editor.

Explicit save actions run source.fixAll.oxc before source.format.oxc. Independent editor.formatOnSave and organize-import actions are disabled. Language settings select Oxc consistently; independent whitespace/newline edits are disabled so ignored files remain unchanged. If VS Code cannot find the declared Node runtime, launch it from a correctly configured shell or set oxc.path.node in local user settings. No machine-specific paths belong in the repository.

Save checks the active document. pnpm fix checks the workspace, safely fixes lint before formatting, still formats after unresolved lint failures and returns failure. Neither a save nor Format Document replaces pnpm check. Use the provided Check and Fix and format tasks for workspace verification.

Actual LSP tests compare CLI diagnostics and safe-fix/format edits, verify stale suppressions as errors and preserve ignored documentation. Clean tarball consumers test config discovery and local formatter overrides through both language servers. A real VS Code extension-host/manual-save flow has not been run. Other extensions or profile save hooks can still interfere; use the provided settings and avoid competing transformations.

Official references: [Oxc VS Code](https://github.com/oxc-project/oxc-vscode), [Oxlint editors](https://oxc.rs/docs/guide/usage/linter/editors.html), [Oxfmt editors](https://oxc.rs/docs/guide/usage/formatter/editors.html), [Oxlint shared configs](https://oxc.rs/docs/guide/usage/linter/nested-config.html), [Oxfmt config](https://oxc.rs/docs/guide/usage/formatter/config.html).

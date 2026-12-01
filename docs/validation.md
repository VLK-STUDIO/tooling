# Validation

Verified on 1 December 2026 with Node 26.13.0 on macOS arm64, pnpm 12.23.0 and npm 12.2.2. The pinned tooling cohort is listed in the [contributor guide](../CONTRIBUTING.md). Version-sensitive plugin and configuration behavior is checked against installed types and actual binaries.

## Checks

| Check                   | Evidence                                                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Types                   | Strict compiler checks cover package source/tests, root scripts and config wrappers                                       |
| Rule, CLI and LSP tests | 66 cases across seven test files                                                                                          |
| Native boundaries       | Turbo checks declared dependencies and package-directory imports                                                          |
| Lint and format         | Pinned Oxc commands report zero warnings/errors and correct formatting                                                    |
| Distribution            | An actual npm tarball installs into clean npm and pnpm consumers outside the repository                                   |
| Editor discovery        | Actual Oxlint/Oxfmt LSPs discover imported wrappers, match CLI diagnostics/fixes and honor a local formatter override     |
| Skills                  | The real skills CLI discovers the collection and copies each skill with all supporting references into a temporary target |
| Public contents         | Repository and archive checks cover filenames, symlinks, public links, workstation paths and common credential formats    |

Rule cases cover function and TypeScript signature parameters, explicit this receivers, every else/else-if, braces, ordinary/JSX/JSDoc comments, strings/URLs, shebangs, exact attached purity markers, local exceptions, blank/missing/broad/unused suppressions, explicit any and the 700/701 physical-line boundary. Safe fixes preserve comments.

Consumers load the built exports and resolve the declared @oxlint/plugins runtime dependency under pnpm. Declarations compile without skipLibCheck; Effect is unavailable to consumer projects. Imported lint extends, formatter composition, local overrides and opt-in native React correctness checks work. Inferred vlk, explicit vlk and an alternative alias load correctly; broad else/comment suppressions fail under each active namespace.

The combined fix pipeline safely adds braces, preserves an unfixable comment, still formats and returns failure. Formatter --check fails before formatting and succeeds afterwards. Explicitly targeting only ignored files returns exit 2 without modifying them.

The native unicorn/no-abusive-eslint-disable rule rejects unnamed disables that could suppress custom-rule diagnostics. The custom justification rule checks names/reasons/locality using the active namespace. RuleTester uses its own rule-to-test namespace; actual CLI tests cover consumer namespaces.

Parallel checks consume already-built output. Distribution tests use npm pack --ignore-scripts to avoid rewriting dist while other checks import it. Manual pnpm pack separately exercises prepack. The archive contains nine JavaScript files, nine declarations, package.json, README.md, NOTICE.md and LICENSE; source tests, source maps and installed skills are excluded.

## Limits

Editor evidence comes from the actual language servers; a manual VS Code extension-host/save flow was not exercised. These local results do not establish a remote CI result or support for other platforms/runtime cohorts. Public-content checks complement review and do not prove the absence of every possible secret or remove material from Git history.

Licensing and release ownership are described in the [release guide](releases.md).

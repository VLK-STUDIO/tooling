# Validation

Verified on 2 December 2026 with Node 26.13.0 on macOS arm64 and GitHub Actions Ubuntu, pnpm 12.23.0 and npm 12.2.2. The pinned tooling cohort is listed in the [contributor guide](../CONTRIBUTING.md). Version-sensitive plugin and configuration behavior is checked against installed types and actual binaries.

## Checks

| Check                   | Evidence                                                                                                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Types                   | Strict compiler checks cover package source/tests, root scripts and config wrappers                                                                                             |
| Rule, CLI and LSP tests | 66 cases across seven test files                                                                                                                                                |
| Versioning              | A disposable checkout verifies bumps/changelogs, lockfile, private root, no automatic commits/tags, empty-plan refusal and detached release checks with committed pending notes |
| Workflow                | The manual release passed validation and archive-consumer checks, then staged with OIDC for maintainer approval                                                                 |
| Native boundaries       | Turbo checks declared dependencies and package-directory imports                                                                                                                |
| Lint and format         | Pinned Oxc commands report zero warnings/errors and correct formatting                                                                                                          |
| Distribution            | An actual npm tarball installs into clean npm and pnpm consumers outside the repository                                                                                         |
| Published release       | Public npm integrity matches the exact validated CI artifact, with signed provenance                                                                                            |
| Editor discovery        | Actual Oxlint/Oxfmt LSPs discover imported wrappers, match CLI diagnostics/fixes and honor a local formatter override                                                           |
| Skills                  | The real CLI discovers and installs the skill with its references; the public skills.sh listing is available                                                                    |
| Public contents         | Repository and archive checks cover filenames, symlinks, public links, workstation paths and common credential formats                                                          |

Rule cases cover function and TypeScript signature parameters, explicit this receivers, every else/else-if, braces, ordinary/JSX/JSDoc comments, strings/URLs, shebangs, exact attached purity markers, local exceptions, blank/missing/broad/unused suppressions, explicit any and the 700/701 physical-line boundary. Safe fixes preserve comments.

Consumers load the built exports and resolve the declared @oxlint/plugins runtime dependency under pnpm. Declarations compile without skipLibCheck; Effect is unavailable to consumer projects. Imported lint extends, formatter composition, local overrides and opt-in native React correctness checks work. Inferred vlk, explicit vlk and an alternative alias load correctly; broad else/comment suppressions fail under each active namespace.

The combined fix pipeline safely adds braces, preserves an unfixable comment, still formats and returns failure. Formatter --check fails before formatting and succeeds afterwards. Explicitly targeting only ignored files returns exit 2 without modifying them.

The native unicorn/no-abusive-eslint-disable rule rejects unnamed disables that could suppress custom-rule diagnostics. The custom justification rule checks names/reasons/locality using the active namespace. RuleTester uses its own rule-to-test namespace; actual CLI tests cover consumer namespaces.

Parallel checks consume already-built output. Distribution tests use npm pack --ignore-scripts to avoid rewriting dist while other checks import it. Manual pnpm pack separately exercises prepack. The archive contains nine JavaScript files, nine declarations, package.json, README.md, NOTICE.md, CHANGELOG.md and LICENSE; source tests, source maps and installed skills are excluded.

## Skill collection

The project-start, feedback, engineering, and council skill changes were checked locally on 3 December 2026 with the contributor cohort above. The real skills CLI discovers all four and installs each selected skill into a temporary target, comparing its resources and license with the source. References are checked within each source and installed skill; a regression fixture rejects a reference into an existing companion folder. The skill-creator validator also accepts each skill's frontmatter.

The public-content check parses external URLs and rejects embedded credentials without restricting hostnames or repositories. Source relevance, public availability and provenance remain review responsibilities. The council's MIT notice retains upstream authorship. Application dependencies and third-party skill collections remain outside the npm distribution.

These checks establish structure and installation, not the reliability of agent decisions. Independent agent forward-testing was unavailable in this session. The preferred application integrations, real browser WebMCP host operation, live AI providers, and search indexing or rich-result appearance were not exercised by these repository checks. The new skill changes have local evidence; the earlier Ubuntu CI and published-release observations above remain dated evidence for that release.

## Product craft and review

On 3 December 2026, all 21 Emil Kowalski skills.sh listings returned matching skill/publisher titles. Skills CLI 1.9.1 discovered all 21 entries at the documented revision. The five-pass installation using the registry's publisher identifier pinned to that commit succeeded in an isolated temporary consumer; all 10 copied source files matched the pinned checkout byte for byte, and the lock recorded the intended commit and content hashes. These checks establish listing availability, discovery, copying and revision integrity; invocation and companion-file requirements still belong to each publisher entry.

Passing a skills.sh HTML page URL directly to CLI 1.9.1 returned SKILLS_DOWNLOAD_NOT_A_SKILL. The revised installation guidance starts from the registry listing's Installation command and uses its displayed publisher source with a reviewed revision, rather than treating the page as a skill archive. Contributor working-tree discovery remains a local distribution check.

The modified vlk-feedback skill was independently installed into a temporary consumer with its example and license. Its readiness example ran with Node 26.13.0 and Playwright 1.65.1 on macOS arm64, reporting prematureFits true, loadedWidth 616, repairedWidth 320 and viewport 320. It demonstrates a loading-shell false pass, a detected loaded-state failure and the repaired fixture. Browser automation is an optional verification dependency in that consumer, not a workspace or distributed runtime requirement.

The skill-distribution check targets Codex and Claude Code together without forcing copy mode. It compares each canonical .agents/skills installation with its source, verifies that the .claude/skills entry is a symlink to that same directory, and validates supporting references through both paths. Consumer examples leave target selection and the shared installation to the CLI; unattended additions use the project's recorded team targets with --yes.

The framework-neutral product-craft reference, supporting-skill catalog and review reference describe conditional specialist use, existing component contracts, exact-state evidence and owned artifact closure. Repository packaging checks establish that the VLK references and licenses travel; they do not establish physical-phone behavior or live application integrations.

An independent forward test applied a snapshot of vlk-feedback to a server-free, delayed two-member fixture. It asserted the loaded marker and both exact record/action names before measurements. At 320, 360 and 390px, loaded content reached 538px and the first Edit action was off-screen; the loading shell fit. The final probe completed five cases and returned exit code 1 for those deliberately exposed quality failures. Keyboard and per-record selection worked after scrolling, while scrolling hid the first record's identifying prefix. A mobile-emulation preflight also demonstrated that a synthetic off-screen tap can succeed; the review guidance now checks visible viewport and container geometry separately from automation success.

The forward test retained its local fixture, fixed skill snapshot, probe, diagnostics and screenshots for inspection, with an explicit artifact inventory and checked links. Its no-network/no-install boundary left publisher passes unavailable, and review-only scope left the fixture unchanged. This is evidence for one local skill use, not general agent reliability, physical-device behavior or a complete edit/save flow. All four VLK entrypoints also passed the skill-creator frontmatter validator.

## Limits

Editor evidence comes from the actual language servers; a manual VS Code extension-host/save flow was not exercised. Local and Ubuntu CI results cover the stated toolchain; other platforms/runtime cohorts remain unverified. Public-content checks complement review and do not prove the absence of every possible secret or remove material from Git history.

The [first release workflow](https://github.com/VLK-STUDIO/tooling/actions/runs/46853887509) validated and staged @vlkoss/oxc@0.1.0 using trusted publishing. A maintainer approved it with 2FA. The staged tarball matched the CI artifact byte for byte; npm's published integrity matches that same archive and includes signed SLSA provenance. Ordinary repository checks make no registry writes.

Licensing and release ownership are described in the [release guide](releases.md).

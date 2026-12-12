# Guidance and deterministic enforcement audit

This review covers all five skill entrypoints and their 23 Markdown references, AGENTS.md, contributor/consumer docs, provenance and the existing check pipeline. Baseline: f01fb45. Historical studies, release procedures and editor setup remain evidence or operational documentation outside automatic skill loading.

## Decisions

The main duplication was mechanical Oxc policy repeated in AGENTS.md and quality guidance, plus ordinary planning/check/report procedures repeated in several skill entrypoints. The longest product-review reference also imposed an ordered specialist sweep, intermediate verification and historical benchmark details on new tasks. Those mechanisms need a task-specific reason; the final outcome and required boundaries remain authoritative.

The [article](https://claude.dev/blog/unhobbling-agent-harnesses/) and its [harness audit](https://github.com/anthropics/skills/blob/main/skills/claude-api/shared/harness-audit.md) inform this review's questions. Their model-specific measurements do not establish a result for Codex, Claude or another host here. We adopted the distinction between completion criteria, necessary boundaries and speculative procedure, rather than importing provider-specific settings or scripts.

## Where enforcement lives

| Requirement                                                                                                      | Mechanism                                                                                       | Guidance retained                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Parameters, braces, imports, line ceiling, comments, else, justified suppressions                                | Existing Oxc preset and rule/CLI/LSP/tarball tests                                              | Domain naming, cohesion, interface depth, initialization and contextual exceptions.                                                          |
| Formatting                                                                                                       | Existing Oxfmt preset and safe-fix pipeline                                                     | A pointer to project commands.                                                                                                               |
| Exact tool pins, shared Oxc cohort and Node compatibility                                                        | New check:toolchain                                                                             | Selecting compatible integrations from installed documentation.                                                                              |
| Strict TypeScript and root script discovery                                                                      | Effective compiler configuration checked by check:toolchain; compilation remains in pnpm check  | Runtime stripping versus actual compilation evidence.                                                                                        |
| Canonical JSON-quoted YAML skill metadata, local files/anchors, resource reachability and distribution isolation | Strengthened skill contract and shared Markdown checker; actual CLI installation remains tested | Whether a trigger or instruction has useful behavioral purpose.                                                                              |
| Project graph and introduced findings                                                                            | check:changed is the Fallow command used by CI                                                  | Which entry points and external consumers are legitimate, and how to interpret findings.                                                     |
| Public contents, package exports/dependency ownership and release artifacts                                      | Existing public-content, boundaries, distribution and versioning checks                         | Provenance rights, historical/private-source review and release authority.                                                                   |
| Authorization, races, idempotency, recovery and truthful outcomes                                                | Trusted application code and contract/state tests in adopting projects                          | Selecting the actual domain invariant and its failure cases. This repository has no adopting application's domain implementation to enforce. |
| UI, SEO and AI quality                                                                                           | Project-specific accessibility/content/state tests, schemas and evaluation cases                | User intent, contextual visual judgment, semantic usefulness and live evidence limits.                                                       |

Each new validator is exercised against legitimate inputs and controlled invalid variants. The root compiler check inspects the compiler's effective file list rather than trusting a script name. Markdown validation covers authored inline links, ATX headings and explicit HTML IDs, excluding fenced examples; it does not claim to implement every Markdown extension.

## File dispositions

| Guidance                          | Disposition and reason                                                                            |
| --------------------------------- | ------------------------------------------------------------------------------------------------- |
| vlk-engineering                   | Shortened to contracts, ownership and conditional references.                                     |
| vlk-verification                  | Shortened to claims, detection ability, boundaries and relevant evidence.                         |
| vlk-project-start                 | Shortened; setup establishes executable policy and short project pointers.                        |
| vlk-feedback                      | Shortened; retained attribution, sanitization and submission authority.                           |
| vlk-council                       | Shortened; independent work stays optional and question-driven.                                   |
| engineering/quality               | Removed cached lint rules and recipes; retained choices checks cannot establish.                  |
| engineering/development-process   | Removed repeated workflow boilerplate; retained consequential decisions and premise testing.      |
| engineering/problem-framing       | Removed generic vocabulary examples; retained ambiguity and distinguishing observations.          |
| engineering/product-craft         | Removed installation repetition and fixed process; retained contextual design decisions.          |
| engineering/frontend              | Removed the repeated useEffect policy; retained component and actor-lifetime integration.         |
| engineering/agent-interfaces      | Retained discovery, shared authority and human/agent boundary distinctions.                       |
| engineering/ai-native-experiences | Retained product interaction and semantic-evaluation decisions.                                   |
| engineering/asynchronous-state    | Retained domain fences, operation identity, partial outcomes and recovery.                        |
| engineering/backend               | Retained Effect adapter/resource and permission compatibility decisions.                          |
| engineering/change-impact         | Retained indirect consumers and contract compatibility investigation.                             |
| engineering/public-discovery      | Retained actual entity/content selection and local versus observed discovery.                     |
| engineering/security-boundaries   | Retained authority and containment; removed repeated stage completion summaries.                  |
| project-start/stack-profiles      | Kept stack decisions; reduced Fallow recipe and mechanical-policy repetition.                     |
| project-start/skill-catalog       | Replaced repeated exhaustive specialist descriptions with task-based discovery.                   |
| verification/agent-harness-review | Reframed around explicit audits, enforced boundaries and evidence for instruction cost.           |
| verification/product-review       | Removed mandatory seven-stage sweep, intermediate rituals and historical measurement cache.       |
| verification/evidence             | Consolidated duplicate claim/boundary guidance into one selection reference.                      |
| verification/evidence-contract    | Retained evidence identity and failure detection; removed repeated stage summaries.               |
| verification/guidance-trials      | Retained controlled comparison, contamination and promotion criteria; removed repeated summaries. |
| verification/measurement-validity | Retained measurement correctness, variability and confounding.                                    |
| verification/oracle-testing       | Retained independent laws, reachable counterexamples and integration limits.                      |
| verification/project-verification | Retained the actual launch/drive/cleanup recipe and drift classification.                         |
| feedback/session-review           | Retained historical source coverage and attribution.                                              |

Repeated stage-completion summaries were removed where the surrounding criteria already expressed the same requirement. Permission and protected-workflow boundaries remain; no mandatory delegation or arbitrary token budget was introduced.

## Size and evidence limits

Whitespace-delimited words across skill Markdown decreased from 16,652 to approximately 11,167 (33%). The five entrypoints decreased from 2,749 to 1,443 (48%); AGENTS.md decreased from 273 to 155 (43%). These are source-size measurements, not tokenizer counts or the actual content loaded in a run. Reference loading remains conditional.

Structural reduction and tested deterministic enforcement support the direction of the change. They do not prove that every remaining instruction improves every model. No controlled fresh-model before/after comparison was run. Such a comparison should include an ordinary task and a protected/ambiguous task, record actual reference access and assess outcome, false completion and correction cost with the same contracts and tools.

Validation on the final code changes: pnpm fix passed; pnpm check passed all 12 tasks, including 66 package tests, root compilation, real language-server and packed npm/pnpm consumers. Skill validation rejected 13 controlled invalid variants while accepting self/duplicate/Unicode anchors, fenced examples and quoted descriptions. Toolchain validation rejected seven broken variants. The actual skill CLI discovered and installed the five skills for shared Codex/Claude targets.

pnpm check:changed exited 0 with a warning verdict: no introduced dead-code or diff-risk findings. Fallow reports estimated CRAP warnings in the new validators; these remain visible because no measured coverage file was supplied. Existing full Fallow health debt remains outside the introduced-findings gate. No new npm API or dependency was introduced.

The changes remain local and uncommitted for human review; nothing was pushed. No remote CI or real extension-host save was observed in this run.

## Feature walkthrough sanity check

A hypothetical profile-conflict recovery feature was traced through an existing adopting project's policies, controller, HTTP contract and test harness. The current server already rejects stale revisions and conflicting request reuse; the proposed UI comparison would preserve drafts, require an explicit resolution and prevent late responses from affecting a newer actor or edit. A lost save acknowledgement must retain its existing replay identity rather than become a new write.

The exercise exposed two gaps in the shortened guidance: final review of integrated behavior was too implicit, and a configured cycles check could be mistaken for complete graph/dead-code coverage. Engineering now explicitly treats correctness, security, maintainability and relevant usability/accessibility/performance as delivery criteria, and calls for the complete affected workflow plus graph cleanup. Verification applies to ordinary delivery, not only repairing missing checks. Quality guidance distinguishes actual analyzer coverage from its presence.

A simple label-only change provides the proportionality counterexample: required checks and the affected render/accessibility behavior remain relevant; unrelated backend/container or lifecycle review does not become mandatory. Final review has a distinct purpose from repeated intermediate judgment.

The walkthrough remains a design simulation. One existing consumer UI fixture test passed; no hypothetical feature, live browser flow or database/provider path was implemented or verified. Project-specific source details stay outside this public collection. This supplies concrete reasoning about instruction coverage, not a controlled model comparison.

## Interaction pacing review

Existing consumer session records were sampled to investigate slow delivery. The evidence partly supports premature broad validation: a technically green asset change required subsequent visual correction, and a UI feature went through full suites before layout refinements. Other mechanisms also appeared: broad mandatory reference loading, tool/instrumentation failures, repeated complete checks after record-only changes, and a resource-sensitive tooling test timing out while a browser suite ran concurrently. A later standalone check passed, but cache and load differences prevent a causal speedup estimate.

The original broad polish task explicitly requested extensive reference work. Its cost cannot be treated as unnecessary tooling overhead. Some consumer instructions still mandate ordered passes and specialist reads, and installed skill copies precede these local candidates. Updating the shared collection alone does not override those project policies.

Development guidance now favors a runnable, visible draft for uncertain interaction choices, with focused feedback first and full cleanup/regressions on a stable direction. Final delivery criteria remain intact. Protected side effects retain required early checks. Verification distinguishes report-only edits from changed behavior and accounts for shared resources before parallel suites. Project startup keeps current policy separate from historical timelines in always-read context.

This is evidence for targeted sequencing and scope changes, not a measured latency improvement or a universal explanation for slow agents. A comparison should measure first useful draft, verified completion, correction burden, repeated checks and actual source access on comparable tasks/models/hosts. Project-specific session details remain in a local artifact outside the distributed collection.

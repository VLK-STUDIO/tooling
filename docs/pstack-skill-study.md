# Pstack skill survey for VLK

## Finding and scope

Pstack offers useful methods for VLK: named failure modes, precise routing, executable project verification and learning from corrections. Most fit the existing five responsibilities. The strongest additions are premise testing after failed fixes, change-impact analysis, measurement validity and verification maintenance. A larger collection is a possible design choice, not a demonstrated improvement.

This is an original source review, not an adaptation or behavioral evaluation. All 60 top-level SKILL.md entrypoints were read, including 24 principle skills. Supporting material inspected includes evaluation, feature, investigation, hypothesis-loop, skill-authoring, session-pickup and safe-pause playbooks; worker guidance; verification-map examples; TypeScript examples; help routing; the publisher README and license. The separate automation triage entrypoint was also inspected. Automation setup/reproduction and the statechart implementation/test corpus were not audited. No upstream workflow was invoked, installed or executed, and this survey does not change VLK skill behavior.

Source: [pstack skills at e47f6af16067](https://github.com/cursor/plugins/tree/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills), revision e47f6af1606775691aa53350127c70f156b16fd4. Reviewed on 7 December 2026. The [publisher license](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/LICENSE) is MIT, copyright 2026 Lauren Tan. Upstream files were read in temporary storage; this report does not redistribute them. Adapted instruction text needs provenance review and applicable notices.

## What VLK can learn from the structure

Pstack separates a mode coordinator, focused workflows and short named principles. A principle often supplies a recognizable trigger and one decision test. A workflow names its artifact and stopping condition. The help layer gives examples of when to choose each capability.

At this revision, 59 of the 60 top-level entrypoints are explicit-only; setup-pstack is the exception. The mode reads and routes to companion files. VLK instead uses discoverable responsibilities and distributes each skill independently. Copying sibling links or relying on a mode to load every rule would break that contract. Put named methods and conditional references inside their owning VLK distribution first. Add a skill only when a separately invokable outcome earns the discovery and maintenance cost.

## Highest-value adaptation candidates

| Candidate                  | VLK owner                              | Proposed improvement                                                                                                                         | Boundary to preserve                                                                                    |
| -------------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Premise testing            | Engineering development process        | After repeated failed fixes, state their shared assumption and make an observation that can reject it before another patch.                  | A diagnostic trigger does not authorize broader scope.                                                  |
| Change-impact analysis     | Engineering with verification evidence | Trace persistence, wire formats, indirect consumers and lifecycle effects; identify and verify critical safety assumptions.                  | A small diff need not trigger a whole-system audit; safety may depend on several facts.                 |
| Measurement validity       | Verification evidence methods          | Check comparable configurations, completed work, correct outputs, noise and relevant workload before a performance or evaluation claim.      | No universal sample count or invented numerical target.                                                 |
| Executable project recipes | Verification and project start         | Reuse or create a proportionate launch, health, drive, evidence and cleanup recipe. Exercise it before calling it usable.                    | Application-specific commands and fixtures stay in the adopting project; existing harnesses come first. |
| Verification maintenance   | Verification                           | Distinguish stale recipes, harness defects, changed requirements and product regressions. Track covered behavior and evidence currency.      | Do not change expectations to fit broken code or demand full-app coverage for every feature.            |
| Structural correction      | Engineering and feedback               | Prefer eliminating a failure through ownership or representation, then enforcing an invariant, then retaining necessary judgment guidance.   | Distributed guidance stays useful where enforcement does not reach the consumer.                        |
| Guidance evaluation        | Verification guidance trials           | Separate visible exploratory trials from blinded comparisons. Freeze organic prompts and acceptance; inspect actual loads and contamination. | A few tasks do not establish universal superiority or an optimal skill count.                           |
| Navigation and wording     | All five skills                        | Use established problem names, conditions before actions and outcome-based pointers. Consolidate meanings at their owner.                    | Terms retain concrete actions and authority limits; a glossary alone cannot supply them.                |

## Existing overlap

Engineering already covers cohesive ownership, public contracts, schema-first boundaries, truthful outcomes and first-class agent workflows. Its asynchronous-state reference covers stale results, retries, coordination and partial success. Verification covers independent expectations, failing-before evidence, artifact/state identity and test-discovery gaps. Council separates independent alternatives from specialist evaluation and verifies synthesis. Feedback distinguishes observed incidents, suspected causes, project preferences and shared proposals.

For these areas, first improve wording and routing. A duplicate reference adds maintenance without a new capability. Useful names include vacuous pass for a check that exercised no relevant cases, independent oracle for expectations derived separately from production, information scent for a pointer that signals its destination, and fencing for stale mutation ownership. Define each where used and retain its operational consequence.

## Selective adaptation and conflicts

No-prose and correct prioritize enforcement over instructions. This is useful, but repository checks do not enforce every adopting project. Keep architectural and security constraints until actual enforcement and consumer reach are established. Diagnostic guidance can also help a consumer repair a violation after a check catches it.

Arena and interrogate offer review separation. Retain independent initial assessments while preserving VLK model and authorization defaults. Different models can share errors; agreement does not prove correctness. Static code evidence, a counterexample and an executable reproduction establish different findings. Architecture, policy and security risks should not disappear merely because a cheap executable demonstration is unavailable.

Build-the-lever and prototype principles sometimes prescribe new artifacts for every nontrivial task. Select a script, model or prototype for concrete benefit. Avoid turning a small fix into a generator or an accepted interaction into a design contest. Public API migrations also need compatibility and release decisions: the upstream internal-migration principle explicitly excludes external compatibility needs.

Do not transplant aggressive comment deletion, mandatory exception expiry/approval, personal response rules, fixed model tables, prescribed delegation or outbound-message defaults. VLK retains exact essential-comment exceptions, safe-fix preservation, project-owned authority and optional application stacks.

Source examples need review. One TypeScript example represents a nonnegative duration with durationMs: number, which still admits negative values. Naming constructive modeling does not establish that the representation enforces its invariant. Formal-model passes likewise cover stated models, bounds and assumptions, not an uninspected implementation. This survey identifies inspiration rather than an authoritative replacement for VLK requirements.

## Proposed adaptation sequence

1. Map repeated claims to their owner, trigger, action, evidence and authority boundary. Separate wording changes from new behavior.
2. Draft a focused wording variant with named concepts and stronger reference pointers. Keep the five responsibilities while checking whether agents reach the right material.
3. Add the demonstrated method gaps: premise testing, change-impact analysis, measurement validity and maintained project verification. Give each a precise trigger and proportionate completion criterion.
4. Compare current and candidate guidance on a small reversible fix, a stale-result or retry defect, a package-consumer change, a misleading measurement and a feedback retrospective. Include an unrelated task to detect over-triggering. Use independent behavioral acceptance and current artifact evidence; report correction burden and observed cost without fabricated savings.
5. Add a skill only after a distinct request or repeated routing failure supports it. Prompt reframing and project-verification generation are plausible candidates. A skill for every principle is not currently justified.

For substantial comparisons, conceal treatment labels and expected findings from candidates, audit file access and report all assigned runs including dropouts. Keep visible exploratory trials useful for the human, while distinguishing their corrections from controlled evidence. Existing guidance trials can own this distinction.

## Full entrypoint inventory

Every top-level skill at the linked revision has a disposition below. Recommendations do not invoke the upstream workflows.

| Source skill                                       | VLK destination or disposition | Reusable idea and limit                                                                               |
| -------------------------------------------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------- |
| architect                                          | Engineering                    | Compare ownership and public contracts for materially uncertain designs.                              |
| arena                                              | Council                        | Independent alternatives and coherent synthesis; agreement remains evidence to inspect.               |
| automate-me                                        | Optional local guidance        | Scope history to the project; confirmed personal preferences remain local.                            |
| benchmark-checklist                                | Verification gap               | Check limiter, configuration fairness, errors, repeatability, relevance and completed work.           |
| blast-radius                                       | Engineering gap                | Trace indirect contracts and prove critical safety assumptions at the relevant boundary.              |
| bro                                                | Writing                        | Plain-language restatement does not currently justify another VLK skill.                              |
| correct                                            | Engineering and feedback       | Eliminate recurring mistakes in structure before adding enforcement or prose.                         |
| create-formal-verification-skill                   | Optional verification          | Select a consequential property; inspect code correspondence and disclose bounds.                     |
| create-verification-skill                          | Verification gap               | Generate and exercise a project recipe for launch, health, driving, evidence and cleanup.             |
| figure-it-out                                      | Engineering                    | Falsifiable completion, riskiest uncertainty first and bounded hypothesis loops.                      |
| how                                                | Engineering explanation        | Explain current behavior from source, separately from historical rationale.                           |
| in-your-own-words                                  | Project start                  | Restate intent where ambiguity changes the next decision.                                             |
| interrogate                                        | Council                        | Separate adversarial evaluation from candidate selection; preserve grounded static risks.             |
| ketchup                                            | Handoff                        | Make each user-owned decision understandable from the reply and current evidence.                     |
| ketchup-video                                      | Optional specialist            | Video can help a requested explanation; it is not core engineering guidance.                          |
| maintain-formal-verification-skill                 | Optional verification          | Distinguish model drift, intended contract changes and code defects.                                  |
| maintain-verification-skill                        | Verification gap               | Recheck current recipes; distinguish doc drift, harness gaps and product regressions.                 |
| make-bot-ui                                        | Platform-specific              | Server-side credentials and untrusted events are useful; bot and hosting setup stay external.         |
| no-comments                                        | Conflict                       | Aggressive deletion conflicts with VLK essential-comment exceptions and safe-fix preservation.        |
| no-prose                                           | Guidance maintenance           | Classify claims and use controlled ablation; retain unenforced authority constraints.                 |
| poteto-help                                        | Discovery                      | Situation-to-capability prompts improve the catalog; a help skill needs navigation evidence.          |
| poteto-mode                                        | Collection structure           | Precise routing is useful; prescribed delegation and nested dependencies are not portable defaults.   |
| principle-attack-the-premise                       | Engineering gap                | Test the shared assumption after repeated failed fixes.                                               |
| principle-boundary-discipline                      | Engineering                    | Parse at boundaries; runtime authorization still needs fresh trusted checks.                          |
| principle-build-the-lever                          | Engineering                    | Use rerunnable tools when repeatability or scale earns their cost.                                    |
| principle-encode-lessons-in-structure              | Engineering and feedback       | Eliminate or enforce failures before prose; confirm enforcement reaches consumers.                    |
| principle-exhaust-the-design-space                 | Council and craft              | Explore meaningful alternatives for unresolved choices, not every accepted design.                    |
| principle-experience-first                         | Engineering and craft          | Evaluate the complete experience of people, agents and maintainers within scope.                      |
| principle-explain-the-number                       | Verification gap               | Name the decision and limiting mechanism; reject noise, skipped work and wrong outcomes.              |
| principle-fix-root-causes                          | Engineering                    | Handle legitimate states; trace invalid states to their producer before patching symptoms.            |
| principle-foundational-thinking                    | Engineering and setup          | Choose data shapes early; foundation work serves the first useful workflow.                           |
| principle-guard-the-context-window                 | Collection structure           | Precise retrieval and bounded outputs; delegation is one available technique.                         |
| principle-laziness-protocol                        | Engineering                    | Consolidate decisions and remove useless indirection while preserving cohesive boundaries.            |
| principle-make-operations-idempotent               | Engineering                    | Reconcile retries and partial runs; do not promise intrinsic idempotency for all external effects.    |
| principle-migrate-callers-then-delete-legacy-apis  | Engineering                    | Coordinated internal migration differs from public consumer compatibility.                            |
| principle-minimize-reader-load                     | Engineering                    | Evaluate both indirection and hidden mutable state; keep adapters with real responsibilities.         |
| principle-model-the-domain                         | Engineering                    | Use models where they remove actual invalid states and scattered decisions.                           |
| principle-never-block-on-the-human                 | Project start and engineering  | Proceed with authorized reversible work; preserve user-owned product and external decisions.          |
| principle-outcome-oriented-execution               | Engineering                    | Bound intermediate breakage to an explicit migration with verified completion boundaries.             |
| principle-prove-it-works                           | Verification                   | Bind evidence to the actual artifact and state; methods establish different properties.               |
| principle-redesign-from-first-principles           | Engineering                    | Assess the coherent target before workarounds; preserve accepted contracts.                           |
| principle-separate-before-serializing-shared-state | Engineering and council        | Prefer independent outputs; coordinate structurally when sharing is a real invariant.                 |
| principle-sequence-verifiable-units                | Engineering                    | Use meaningful verification boundaries without a test or commit after every trivial edit.             |
| principle-subtract-before-you-add                  | Engineering and guidance       | Remove dead paths and instructions within scope; retain external guarantees and policy.               |
| principle-test-behavior-not-implementation         | Verification                   | Tests should reject broken behavior and survive contract-preserving internal changes.                 |
| principle-type-system-discipline                   | Engineering                    | Model variants and semantic identity; static types do not establish runtime authorization.            |
| recall                                             | Optional resumption            | Reconstruct scoped working context and confirm current state without redoing completed work.          |
| reflect                                            | Feedback                       | Distinguish missed discovery, unclear guidance, enforceable lessons and one-off preferences.          |
| reframe                                            | Vocabulary                     | Use established names that change behavior and explain where analogies stop fitting.                  |
| setup-pstack                                       | Platform-specific              | Preserve user execution settings; a VLK model-management layer needs a concrete consumer need.        |
| sharpen                                            | Project start and engineering  | Improve raw evidence, method and acceptance while retaining scope.                                    |
| show-me-your-work                                  | Engineering handoff            | Keep decision-to-evidence trails in existing records; avoid mandatory TSVs and reviewers.             |
| statechart                                         | Optional specialist            | Readable counterexamples and proof gaps help; scripts and toolchains need separate assessment.        |
| swarm                                              | Council boundary               | Partitioned coverage differs from competing designs; report missing slices and predeclare race rules. |
| tdd                                                | Verification                   | Use practical failing-before signals; avoid expensive harnesses merely to satisfy procedure.          |
| teach                                              | Explanation                    | Build from the question and preserve confidence labels; visuals answer a concrete need.               |
| technical-writing                                  | Guidance maintenance           | Separate procedure, reference and explanation; use conditions before actions and precise link labels. |
| typescript-best-practices                          | Engineering                    | Inspect schema and type claims; reject blanket hot-path exceptions and unproved examples.             |
| unslop                                             | Writing                        | Remove empty language and use consistent names; retain evidence-based uncertainty.                    |
| why                                                | Engineering and feedback       | Use decisions and history for rationale; label inferred motivation and missing records.               |

## Selected source links

- [Premise testing](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/principle-attack-the-premise/SKILL.md).
- [Change-impact analysis](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/blast-radius/SKILL.md).
- [Measurement validity](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/benchmark-checklist/SKILL.md).
- [Project verification generation](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/create-verification-skill/SKILL.md).
- [Project verification maintenance](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/maintain-verification-skill/SKILL.md).
- [Guidance pruning](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/no-prose/SKILL.md).
- [Blinded evaluation playbook](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/poteto-mode/playbooks/eval.md).
- [TypeScript examples](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/typescript-best-practices/references/patterns.md).
- [Separate automation triage workflow](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/automations/benny/skills/triage-issue-reports/SKILL.md).

## Evidence and limits

The subsequent guidance revision applies the study's focused methods in [engineering](../skills/vlk-engineering/SKILL.md) and [verification](../skills/vlk-verification/SKILL.md), with shorter entrypoints across all five skills. Problem framing, premise testing, change impact, measurement validity, project-recipe maintenance and controlled-trial hygiene now have concrete triggers and completion criteria. This implementation does not establish comparative superiority; actual validation and limits are recorded in [validation notes](validation.md).

The inventory was checked against the archive at the fixed revision. It establishes source-level intent and structure, not automatic invocation, consumer installation, model performance, statechart correctness or reliable workflow execution. Unimplemented recommendations remain proposals. Repository validation of this report checks current public content and links, not the effectiveness of proposed wording.

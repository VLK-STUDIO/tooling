# AI for UI study

Studied on 3 December 2026. This note records research findings; maintained workflow guidance lives in the skill references linked below.

The most useful contribution is a deliberate path from understanding the interaction to exploring it, implementing it, stressing it, reviewing it and retaining confirmed decisions. The five-pass polish workflow addresses only part of that path. VLK can compose the publisher's specialist skills while strengthening readiness, shared contracts, useful evidence and review closure.

## Sources and evidence

Read all 20 public pages listed in the [AI for UI skill index](https://aiforui.dev/skills) and all four public workflows. Checked selected underlying instructions at [emilkowalski/skills revision f2a50de0df80919bea4a498af1c7d2b38bce5ebf](https://github.com/emilkowalski/skills/tree/f2a50de0df80919bea4a498af1c7d2b38bce5ebf): prototype, learn-taste, ask-emil, pick-ui-library, emil-design-eng, break-ui, fix-layout-shift, gestures, animation-performance, choreograph, remove-animations, find-animation-opportunities and improve-animations, plus the plan template and UI/performance cheatsheets. The repository also lists write-swift, which is outside the public website's 20-page index and this web-interface study.

Exercised the live prototype picker, the break-ui playback/pause controls, the Click example in fix-layout-shift, and slow playback for remove-animations, choreograph and the design-engineering tooltip example. The prototype picker changed the onboarding structure. The loaded worst-case member row exposed an unreachable trailing action and incorrect singular copy in the before example. The tooltip comparison reached a moment where the before side still showed Bold while the after side already showed Italic. These are observations of the publisher's demonstrations, not tests of an adopting application.

The public pages and pinned instruction files are separate sources: website summaries can omit invocation or mutation restrictions. The website presents live illustrative comparisons; it does not establish a device benchmark or prove an application integration. Paid course lessons, physical-phone behavior, real network throttling and the publisher's recording script were not exercised. No specialist skills or application dependencies were installed.

The pinned repository's [license](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/LICENSE) is MIT, copyright 2026 Emil Kowalski. This note is an original synthesis with source links. Publisher instructions and supporting resources remain upstream; the repository license does not establish redistribution rights for separate course materials.

## Lessons to apply

### 1. Select a workflow from the actual problem

[Ask Emil](https://aiforui.dev/skills/ask-emil) reads a candidate skill before recommending one short path. Bad motion, unnecessary motion, missing motion, layout movement and poor frame delivery are different problems. A catalog should state which question a skill answers, its invocation conditions, its output and the next useful step.

VLK's [supporting-skill catalog](../skills/vlk-project-start/references/skill-catalog.md) already selects by need, but could explain these distinctions more precisely. Strengthen its routing before creating another orchestration skill. An installed skill is a capability to select, not a reason to run it.

### 2. Explore interaction alternatives in working context

[Prototyping](https://aiforui.dev/skills/prototype) compares different layouts, densities and interaction models in a full-size working surface. Each alternative has a named axis and a tradeoff. Instant switching makes comparison practical. A user selects the direction before it is integrated.

For unresolved product choices, propose functioning alternatives using the accepted component system and realistic content. Use isolated prototype surfaces and keep the selection decision separate from evidence that a variant works. This is a useful conditional addition to frontend guidance, beyond the general instruction to explore distinct directions.

### 3. Stress what the contracts actually permit

[Break UI](https://aiforui.dev/skills/break-ui) maps rendered values to their sources, limits and optionality, then varies data at the real fixture or API boundary. It covers short and missing values, one-item pluralization, localization, difficult scripts, images and bounded list sizes as well as long text.

A useful VLK review should record the fixture and intended rendered state before checking geometry. Missing contract limits are findings. Invalid-request tests and valid-content stress tests serve different claims. Preserve successful regression fixtures and check the normal dataset again after a stress-case fix.

### 4. Preserve identity when text must fit

The pinned [break-ui instructions](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/break-ui/SKILL.md) distinguish wrapping, end truncation, middle truncation and clamping by the field's meaning. A label can fit while hiding the part needed to distinguish two records. Compared amounts and numbers need readable values.

Extend product-review criteria beyond overflow: can the user identify and select the exact record, read the full value through an accessible path, and still reach the action? Apply the same criterion to human controls and agent-visible names and values. A universal truncation or min-width recipe cannot establish that.

### 5. Review movement during use, not only after loading

[Fix Layout Shift](https://aiforui.dev/skills/fix-layout-shift) examines loading and subsequent interaction. Late counts can move a tab under the pointer; validation text, font swaps, changed button labels and scrollbar removal can disturb ongoing work. It groups findings by cause so one owning component can fix multiple surfaces.

VLK should test intended state transitions and their outcomes, including actions attempted while data arrives. Separate expected response to an action from unexpected later movement. Combine measurements with observation; a low instability score does not establish readable or stable interaction. Use equivalent before/after conditions and diagnose a failure to reach readiness before attributing it to the application or instrumentation.

### 6. Judge motion by purpose, frequency and input

[Remove Animations](https://aiforui.dev/skills/remove-animations), [Find Opportunities](https://aiforui.dev/skills/find-animation-opportunities) and [Design Engineering](https://aiforui.dev/skills/emil-design-eng) make restraint explicit. A useful report explains what stays static as well as what changes. A first hint can need delay while repeated nearby hints should respond promptly.

For VLK, name the purpose, frequency of use and input path before prescribing motion. Keep readable data and high-frequency navigation responsive. Publisher duration tables and categorical taste rules are reference judgments; apply them through accepted product decisions and observed behavior. They do not justify new universal lint rules.

### 7. Separate direct manipulation from release behavior

[Gestures](https://aiforui.dev/skills/gestures) distinguishes tracking from release: the dragged object follows the pointer directly, then release behavior considers momentum, distance and velocity. Linked visual values derive from the same progress. [Choreograph](https://aiforui.dev/skills/choreograph) makes relationships between transitions explicit and requires interruption checks.

Review a short fast gesture, slow incomplete gesture, reversal, cancellation and repeated activation. Check that controls inside a draggable surface remain usable and scroll behaves correctly. Preserve the existing primitive's focus, dismissal and keyboard semantics. Decorative pointer-following springs are a different use case from functional dragging. Physical-device evidence remains necessary for physical-device claims.

### 8. Diagnose frame cost under representative work

[Animation Performance](https://aiforui.dev/skills/animation-performance) separates which properties change from which execution path drives them. It investigates main-thread work, render frequency, content growth and inherited style updates before adding optimization hints. Its fuller guidance explicitly treats acceleration as browser-dependent.

Profile the actual affected interaction while relevant loading or rendering work occurs. Set budgets for the supported devices and refresh rates. CPU throttling models only part of a device. A transform declaration or successful slow-playback demonstration is not proof of compositor execution or frame delivery. Version-specific library advice needs matching installed documentation before implementation.

### 9. Make removal a behavior-preserving change

The pinned [remove-animations instructions](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/remove-animations/SKILL.md) check hidden initial states, animation callbacks, delayed unmounts, focus timing and tests before deleting motion.

Removing a transition should leave the final state visible, focus correct and the business outcome intact. Verify those outcomes and remove orphaned code at its owner. This is a reusable correctness lesson, not just visual polish.

### 10. Retain confirmed decisions at the right scope

[Learn Taste](https://aiforui.dev/skills/learn-taste) traces a proposed rule to a user quote, edit or confirmation. It marks inferred reasoning, filters one-off corrections, checks existing guidance and narrows the generalization to the useful component class. It also proposes pruning stale or duplicate records.

VLK already preserves confirmed taste and distinguishes proposals from policy. A concrete decision record could add source evidence, applicable scope, reason, exceptions and the existing record it replaces. Repair an ineffective pointer or rule before adding another copy. Confirmed local preferences should remain local; they become shared tooling proposals only with reusable evidence and an assessed false-positive boundary.

## Workflow composition

The publisher offers four distinct paths:

| Situation                                                | Published order                                                                                         | VLK interpretation                                                                                                               |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| [New interface](https://aiforui.dev/build-something-new) | prototype → animate → break-ui → review-animations → learn-taste                                        | Explore when uncertain, let the user choose, then implement and review the selected direction.                                   |
| [Existing motion](https://aiforui.dev/existing-app)      | remove-animations → improve-animations → find-animation-opportunities → animate → animation-performance | Simplify first, assess what stays, select useful additions, then verify the result.                                              |
| [Mobile work](https://aiforui.dev/build-for-mobile)      | pick-ui-library → gestures → mobile-native → animation-performance                                      | Preserve accepted primitives and evaluate their supported touch behavior; library selection is conditional on a real unmet need. |
| [Product polish](https://aiforui.dev/polish)             | break-ui → fix-layout-shift → mobile-native → review-animations → emil-design-eng                       | Complete relevant passes in a deliberate order, with readiness and evidence closure around them.                                 |

Honor the actual selected skill's invocation and mutation policy within the task's existing authorization. The pinned prototype, learn-taste, ask-emil and pick-ui-library entries declare disable-model-invocation; review-animations does too. Some other entries report before fixing, while improve-animations has explicit delegation branches. Studying these instructions does not invoke them or authorize agents, account writes, dependency changes or publication.

Some pinned instructions refer to companion skills through sibling paths. VLK's isolated distributions require discoverable companion names and conditional invocation instead. Third-party installations need their own supporting-resource and revision verification; the existing VLK distribution test establishes only the VLK collection's packaging.

## Applied guidance and remaining validation

The verification [product-review reference](../skills/vlk-verification/references/product-review.md) implements the guidance proposed in [issue #1](https://github.com/VLK-STUDIO/tooling/issues/1): identified fixtures and states, proportionate flow coverage, relevant craft passes, evidence limits, instrumentation preflight and explicitly owned artifact closure. It includes identity/selection and behavior-preserving removal criteria, with an original runnable readiness example.

The engineering product-craft reference separated framework-neutral craft from the React/TanStack reference when this study was written. Both are now part of [studio choices](../skills/vlk-engineering/references/choices.md). The [catalog](../skills/vlk-project-start/references/skill-catalog.md) now names all 21 publisher skills through skills.sh with selection conditions and pinned installation examples based on the registry's published CLI source identifier. Project-start records useful future triggers; council asks for named alternative axes and explicit prototype closure. The existing four-skill structure owns these responsibilities.

Use the publisher's skills from their original source. Reuse current project records, tokens, installed tools and component contracts. Evaluate library recommendations against those choices; a general catalog should not replace UI SDK, TanStack or another accepted stack.

The next useful validation is a public application fixture exercising ordinary and difficult data, late updates, exact record selection, cancellation, keyboard behavior and repeated use. That would test whether the proposed guidance changes agent behavior and catches defects. Reading instruction files and passing packaging checks cannot establish that.

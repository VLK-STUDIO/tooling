# Product review

A product-quality claim identifies the rendered state it evaluated, exercises the relevant workflow and closes the lifecycle of its review artifacts. Use this method for delivered UI or a review whose existing checks leave those claims unverified. Keep verification proportionate: review the complete affected feature flow, broadening page-family coverage for a milestone or explicit app audit.

The source craft sequence is [AI for UI: Polish Your Product](https://aiforui.dev/polish): break-ui → fix-layout-shift → mobile-native → review-animations → emil-design-eng. The inspected publisher cohort is [emilkowalski/skills at f2a50de0df80919bea4a498af1c7d2b38bce5ebf](https://github.com/emilkowalski/skills/tree/f2a50de0df80919bea4a498af1c7d2b38bce5ebf). This reference composes that workflow with VLK evidence and closure discipline; specialist instructions remain with the publisher.

## 1. Define the reviewed scope

Inventory the affected page families, human and agent flows, data sources, states and supported environments. Include relevant loading, loaded, empty, error and partially applied outcomes. Identify the acceptance criteria and the observations that could disprove the claim.

Use the project's existing component system, installed tools, browser capabilities and authorization. Select relevant specialist skills rather than launching a whole-app sweep for a small change. Record omitted scope and its reason.

Completion: each in-scope claim has an intended state, flow and evidence method; omitted scope is explicit.

## 2. Prove the intended state before evaluating it

Map fixtures to real contracts and enter them through the existing fixture, props, mock or API boundary. Choose realistic difficult values or documented limits, including short, missing, localized and one-item cases. Missing limits are findings; invalid-request coverage is a separate claim.

Before geometry assertions or screenshots, assert a known record, value or confirmed outcome in the intended state. Choose the application's readiness signal explicitly. A visible container, elapsed timeout, network idle or a busy flag alone can miss loading placeholders, the wrong fixture or background updates. If the intended state cannot be reached, report failed verification and diagnose the cause; do not classify it as an instrumentation defect without evidence.

The [readiness example](../examples/readiness.mjs) demonstrates the false pass in a server-free browser fixture. From a project-local skill installation in a project with @playwright/test and its Chromium browser available, run:

```sh
node path/to/vlk-verification/examples/readiness.mjs
```

It first proves that the loading shell fits a 320px viewport, then renders a known long value and proves that the loaded interface overflows. It checks both the readiness marker and exact content, repairs the isolated fixture and checks it again. The explicit transition removes timing races. This is an evidence-method example, not a required application CSS recipe or a new runtime dependency.

Reproduced on 3 December 2026 with Node 26.13.0 and Playwright 1.65.1 on macOS arm64: prematureFits was true, loadedWidth was 616, repairedWidth was 320 and the viewport was 320. Font widths can vary; the assertions check overflow and repair rather than requiring an exact loaded width.

Completion: each capture or assertion names the fixture and state it actually checked, and a known failure is detected in that state.

## 3. Preflight the observation method

Try the proposed recording, trace or performance instrumentation on one small representative flow before a large sweep. Verify that it reaches the intended state, captures the relevant interaction, produces readable output and closes its resources. Use the same fixture, viewport, revision and instrumentation settings for comparable before/after evidence.

Record browser, device, tool versions and relevant cache, delay or throttling settings. A controlled API delay is not real network throttling. CPU throttling does not reproduce a phone's GPU, memory or input behavior. State what each environment actually establishes.

Completion: the evidence method runs on the small flow and supports the intended observation; failures and unavailable instrumentation have an identified scope.

## 4. Study and apply the relevant craft passes

For relevant live references use: open → trigger → reverse or repeat → compare → slow playback where available → state the observed principle → test it locally. Record the source, behavior observed and local acceptance criterion. A read page or copied recipe is different from an exercised example. If interaction or playback is unavailable, report that limit.

Run applicable authorized passes in the source order. Verify each pass's applied fixes before advancing, and revisit earlier checks when later changes affect them. A skipped pass records its reason and unverified claims. Read the actual selected entry and supporting resources; installed skills preserve their invocation and mutation boundaries. In the inspected cohort review-animations is explicit-only, and break-ui reports before applying requested fixes. A VLK trigger does not override those policies.

| Pass and precise source                                                                                                                     | Live reference                                                           | Completion criterion                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [break-ui](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/break-ui/SKILL.md)                   | [Member row](https://aiforui.dev/skills/break-ui)                        | In-scope values map to contracts; realistic stress and normal data remain readable, identifiable and actionable at relevant container widths and enlarged text.                  |
| [fix-layout-shift](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/fix-layout-shift/SKILL.md)   | [Refresh, Click and Number](https://aiforui.dev/skills/fix-layout-shift) | Load and interaction evidence identify unexpected movement, its cause and the applied fix; delayed data does not redirect an attempted action.                                   |
| [mobile-native](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/mobile-native/SKILL.md)         | [Press and release](https://aiforui.dev/skills/mobile-native)            | Relevant pointer, input, target, zoom, viewport, safe-area and scrolling behavior is checked; emulation and physical-device claims are separate.                                 |
| [review-animations](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/review-animations/SKILL.md) | [Review guide](https://aiforui.dev/skills/review-animations)             | Each in-scope animation has a purpose and an assessed frequency, input path, timing, origin, interruption, frame behavior and reduced-motion treatment, with a reasoned verdict. |
| [emil-design-eng](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/emil-design-eng/SKILL.md)     | [Tooltip toolbar](https://aiforui.dev/skills/emil-design-eng)            | The final flow is visually reviewed for hierarchy, density, alignment, press/focus behavior, repeated hints and truthful outcomes after mechanical checks pass.                  |

Select conditional supporting skills through [skills.sh](https://skills.sh/emilkowalski/skills): apple-design for intended physical/spatial behavior; find-animation-opportunities to assess additions; animate for selected single-element motion; choreograph for coordinated changes; gestures for direct manipulation; animation-performance for measured frame issues; and learn-taste for explicitly selected retention of confirmed preferences. Their live pages are available through the [skill index](https://aiforui.dev/skills). Installation does not make every supporting skill applicable.

For a missing relevant skill, inspect its skills.sh listing and use the published CLI command under the project's installation constraints. The CLI receives the registry's publisher source, not the skills.sh HTML URL. For the inspected cohort and skills CLI 1.9.1, a reproducible five-pass installation uses the registry's publisher identifier pinned to the reviewed commit, with the CLI's shared installation and agent selection:

```sh
pnpm dlx skills@1.9.1 add emilkowalski/skills@f2a50de0df80919bea4a498af1c7d2b38bce5ebf --skill break-ui fix-layout-shift mobile-native review-animations emil-design-eng
```

Choose only the needed names for narrower work. The project owns its CLI version, team targets and restore mechanism. Keep shared canonical files and the CLI's recommended symlinks. For unattended additions, use the recorded team target set with --yes; inside an agent, --yes alone can select only that agent. Verify the recorded revision, source hashes, required resources and licensing. Some publisher entries assume companion skill files; resolve those prerequisites from the publisher rather than copying their content into VLK. Preserve accepted component contracts and design decisions when applying specialist recommendations.

Completion: each relevant pass has applied and verified outcomes or an explicit gap, with source locations and Before / After / Why findings.

## 5. Review the delivered workflow

Run the applicable mechanical checks, then inspect the final delivered UI. Combine executable checks and visual judgment for container overflow, readable text, target geometry, keyboard/focus behavior, exact-value selection and interruption. A value that fits can still hide the part needed to distinguish two records.

Check action geometry against the visible viewport and its containing region, including clipping and scroll position. A successful scripted click or tap, DOM presence or focus alone does not establish that the user can see and reach the action. In mobile emulation, the layout viewport can differ from the visual viewport; record which boundary was evaluated.

Exercise ordinary use, repeated activation, cancellation, reversal and recovery through the affected flow. Compare human and agent outcomes through their actual interfaces. Removing motion must preserve visible final states, focus and completion behavior; inspect callbacks or unmount timing that previously depended on it.

Fix causes at their owning component or capability. Avoid universal CSS patches, identical timing everywhere or replacing an accepted primitive to imitate a reference. Record contextual tradeoffs against the project's criteria.

Completion: final evidence supports the in-scope delivered experience, and unresolved failures or unavailable checks remain explicit.

## 6. Close owned artifacts and links

Inventory generated paths with their creator, purpose, retention decision and referring documents. Record ownership before writing or removing outputs. Preserve permanent regression fixtures and durable measured findings. Remove or intentionally retain temporary recordings, logs and scripts by their known owned paths. Existing user files and private browser state retain their own lifecycle. Keep authentication proofs and selected private data out of screenshots, recordings and shared observations.

For example, a review that created all of the following can close them as follows:

| Owned artifact                              | Decision                                                                | Documentation action                                                         |
| ------------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| tests/fixtures/member-worst-case.json       | Retain as permanent regression data.                                    | Link the regression command and fixture from the existing validation record. |
| tests/member-row.spec.ts                    | Retain as an executable regression.                                     | Record the failure it detects and verified state.                            |
| artifacts/product-review/member-before.webm | Remove the temporary recording after retaining the finding.             | Retire its link from the review record.                                      |
| artifacts/product-review/member-after.webm  | Remove, or deliberately retain in the project's durable artifact store. | Replace its local link with an accessible retained target when kept.         |
| scripts/review-member.mjs                   | Remove the one-off owned capture script.                                | Replace its invocation with the permanent regression command.                |

Delete individual recorded owned paths; use directory removal only when the entire directory is known to belong to the review. Check referring documents after cleanup and ensure retained evidence is accessible under the project's storage and privacy constraints. A file label alone does not establish ownership.

Completion: every generated artifact has a final disposition, useful fixtures and findings remain discoverable, and removed outputs leave no stale documentation links.

## 7. Report the verified scope

Use the project's existing records. Include source/revision, fixtures and states, exercised reference examples, Before / After / Why findings with locations, actual commands and observations, and artifact dispositions. Mark each claim verified, failed or unverified. Skipped checks name the reason and affected scope. Keep measured observations, source recommendations and inferred conclusions distinguishable.

Completion: another agent can find the permanent evidence, reproduce the checks and understand both the outcome and its limits.

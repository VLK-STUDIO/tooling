# Choose evidence for the claim

Use repeatable checks for stable requirements and inspectable evidence for judgment. A mechanical proxy proves the property it measures; combine it with a workflow review when the broader quality claim needs more.

## Working methods

| Concern             | Executable or measured evidence                                                       | Judgment and observation                                                         |
| ------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Correctness         | Types, schemas, behavioral and contract tests                                         | Whether outcomes satisfy the actual domain requirement.                          |
| Architecture and DX | Declared boundaries, public consumer fixtures, real CLI/build paths                   | Cohesion, interface depth, navigability, ease of change, and useful failures.    |
| Agent usability     | Capability discovery, structured inputs/outcomes, agent action and permission cases   | Can an agent find, understand, perform, and confirm the intended workflow?       |
| Performance         | Repeatable representative benchmarks, traces, bundle or query measurements            | Responsiveness and whether delays disrupt the task.                              |
| UI, UX, and motion  | Keyboard/focus checks, accessibility checks, states, recordings, reduced-motion cases | Hierarchy, consistency, recovery, purposeful motion, and fit to the product.     |
| Public discovery    | Rendered content, metadata, canonical/link checks, structured-data validation         | Clear answers, accurate entities, useful content, and observed discovery.        |
| AI capabilities     | Representative evaluation cases, tool/contract checks, latency and cost measurements  | Task success, output usefulness, user control, and fit of the interaction model. |

Record expected behavior and useful failure signals before implementing a check. Choose project-specific budgets and datasets from representative workflows. A script should return a meaningful failing status, identify the affected capability, and preserve the original diagnostic.

Bind runtime evidence to the fixture, state, environment and revision it actually evaluated. A visible shell is insufficient evidence of loaded content; assert the intended record, value or outcome before testing its geometry. Check loading, empty, failed and partially applied states as separately identified cases. For UI review, use [product review](product-review.md) for readiness, craft passes and artifact closure.

## Human and agent interfaces

For backend MCP or other agent entry points, exercise discovery, valid and invalid requests, allowed and denied operations, observable state, and confirmed outcomes. Verify that the real interface reaches the shared domain path and current authorization. An agent-facing callback acknowledgement can differ from business completion.

For UI SDK, check that relevant controls appear with meaningful names and usable actions, that choices can be discovered, and that agent changes reach the same state and validation as human changes. Verify final values and outcomes, including cancelled changes, instead of relying only on an action's success flag.

Exercise keyboard, focus, pointer, and accessibility behavior through their own interfaces too. Agent actions do not establish that keyboard handling works. Bridge tests do not establish real browser WebMCP registration or host operation. Record which layer was exercised.

## Architecture and coding-agent DX

Validate the public interfaces agents and other consumers use. For a package, exercise a clean built or packed consumer. For a CLI, inspect exit codes, structured diagnostics, configuration discovery, and cleanup. Keep type checking separate from execution when a runtime only strips types.

Review whether module names and documentation lead to the owning capability, whether contracts expose the needed outcomes, and whether errors guide the next investigation. Use actual navigation or consumer tasks to reveal confusing interfaces.

## Public pages

Check the served or rendered public page, its meaningful text, metadata, canonical URL, internal links, and intended crawl/index settings. Validate Schema.org JSON-LD against relevant vocabulary and the chosen search service's requirements, and ensure it matches visible facts. Exercise the deployment path when a serving or templating claim depends on it.

Use search-service observations for indexing, rich results, and answer-engine citations. Local markup checks establish technical properties; report observed discovery separately.

## AI-native product flows

Evaluate representative user intentions, useful outcomes, clarification, unsupported requests, uncertain output, failures, and recovery. Capture model/provider, prompt and tool revisions, the cases exercised, and the environment. Judge semantic outcomes and the user's task rather than incidental wording.

Use controlled providers for repeatable contract and state tests, and actual provider runs for claims about live model quality when authorized and available. Report the sample and variability; deterministic fixtures and one successful prompt do not establish general quality.

Compare interaction directions through working workflows. Inspect progress, previews, correction, cancellation, and confirmation where they matter. Combine behavioral checks, evaluation cases, measured responsiveness, and design review.

## Feedback is complete when

The agent can run the relevant method, recognize a material failure, inspect enough evidence to diagnose it, refine the result, and report the verified scope accurately. Run the applicable checks again after material changes. Expand verification when a new failure or unresolved claim requires it.

Keep durable findings and regression fixtures discoverable. Give temporary outputs explicit ownership and retention decisions; retire links when their targets are removed. A retained artifact must remain accessible under the project's privacy and storage constraints.

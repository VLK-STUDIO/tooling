# Choose evidence for the claim

Use repeatable checks for stable requirements and inspectable artifacts for judgment. A proxy establishes the property it measures; broader claims need the corresponding workflow.

| Concern          | Deterministic or measured evidence                                | Judgment that remains                         |
| ---------------- | ----------------------------------------------------------------- | --------------------------------------------- |
| Correctness      | Types, schemas, behavioral/contract tests                         | Whether the contract satisfies domain intent. |
| Architecture/DX  | Declared boundaries, packed consumers, real CLI/build paths       | Cohesion, interface depth and ease of change. |
| Agent usability  | Human path and structured operation: discovery and outcome        | Can each audience complete the same outcome?  |
| Performance      | Representative benchmarks, traces, bundle/query measurements      | Whether delay disrupts the user's task.       |
| UI/motion        | Content, geometry, keyboard/focus, accessibility and state checks | Hierarchy, purposeful motion and product fit. |
| Public discovery | Served content, metadata/links, JSON-LD validation                | Useful answers and observed discovery.        |
| AI capabilities  | Evaluation cases, contract checks, latency/cost measurements      | Semantic usefulness and user control.         |

Define expected behavior independently of implementation. Give a check meaningful failure status and useful diagnostics. Bind observations to the actual revision, fixture, state and environment. A visible loading shell cannot establish loaded content; assert the intended value or outcome before its geometry. Use [product review](product-review.md) for UI evidence and [measurement validity](measurement-validity.md) for numbers.

## Choose the real boundary

For packages, use clean built/packed consumers; for CLIs, exercise configuration discovery, diagnostics, exit status and cleanup. Runtime type stripping requires a separate compilation check. Inspect whether actual navigation leads to the owner and whether failures guide investigation.

For human and agent interfaces, exercise parity through the product interface and the structured operation: discovery, allowed and denied actions, cancellation, and confirmed state. Shared domain execution and current authorization remain authoritative. Driving the screen confirms the human path. A bridge test cannot establish keyboard behavior or live WebMCP host operation; label the exercised layer.

For public pages, inspect served content, canonical identities, links and intended indexability. Validate structured data against its vocabulary and visible facts. Crawling, indexing and answer citations require search-service observations beyond local markup.

For AI flows, evaluate representative intentions, unsupported requests, failures and recovery. Record model/provider, prompt/tool revision, cases and variability. Controlled providers can test contracts/state; live semantic claims need actual provider runs. One successful prompt does not establish general quality.

## Close the evidence

The result should support diagnosis and delivery within explicit limits. Rerun affected checks after material changes or unresolved failures, broadening only when the claim requires it. Keep regressions and findings discoverable. Give temporary outputs ownership and retention decisions, retire removed links and preserve privacy.

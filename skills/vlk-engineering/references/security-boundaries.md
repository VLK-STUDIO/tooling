# Enforce the actual trust boundary

Use this reference for identity/permission changes, sensitive information, privileged integrations, or agents combining untrusted content with data and actions. Select controls from the actual workflow and consequences. [NIST SSDF](https://csrc.nist.gov/pubs/sp/800/218/final) and [OWASP ASVS](https://asvs.owasp.org/) provide outcome and verification guidance; they do not certify an application merely because it uses a strict stack.

## Authority and data

Identify the acting principal, any person it represents, resource/tenant, permitted effect, information visibility and lifetime of delegated authority. Resolve current permissions at the trusted execution boundary, including after queues, retries and coordination. Authenticate through trusted context rather than caller-supplied role fields.

Human and agent adapters use shared authoritative operations. Equal access to an operation does not imply identical privileges. Schemas validate shape, typed effects describe dependencies/failures, and UI capabilities aid discovery; each leaves resource authorization and data visibility to trusted code.

Treat external documents, tool responses, user content and model output as data with scoped provenance. They cannot grant new authority. Validate proposed actions, targets, destinations and visibility before effects. Private context plus untrusted content plus outbound actions requires explicit containment; prompt instructions alone cannot establish it. See [OWASP prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) and [excessive agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/).

Completion: the workflow's permissions and data flow are enforced independently of model interpretation and interface visibility.

## Runtime and dependencies

Configure and verify the task's actual filesystem, network, credential, browser, MCP and connector authority. These surfaces can have different controls. A branch or worktree isolates code changes; it does not isolate OS access, production credentials or external side effects. Use disposable environments and narrow development data/credentials where the task permits them.

Inspect matching SDK and [MCP security guidance](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices) for protocol integrations. Session identifiers, tool descriptions and safety annotations do not provide application authorization. Preserve audience/scope boundaries and originating-user authority through intermediaries.

Keep dependency sources, versions and installation behavior inspectable. Scope build/release credentials and review distributed artifacts. [SLSA provenance](https://slsa.dev/spec/v1.1/levels) establishes build relationships, not that source or dependencies are benign.

Completion: available authority matches the task, integration guarantees are understood, and unverified containment is reported rather than assumed.

## Failure, review and recovery

Exercise representative allowed and denied cases through the real boundary. Include object/tenant visibility and stale authorization when they affect the claim. For external mutations, test lost acknowledgements, retries and partial completion with the actual disposable adapter or a clearly identified controlled provider.

Preserve operation identity, truthful outcomes and useful recovery. Resource finalization inside a running process does not establish crash-durable coordination or reversal of an accepted external action. Distinguish UI undo, transaction rollback, compensation and an irreversible effect.

For material identity, payment, sensitive-data or delegated-action changes, use focused security scrutiny and the project's required independent reviews. Confirm consequential actions against their concrete effect when policy requires it; repeated approval of routine safe checks adds no security evidence.

For deployed products, identify how bad changes are detected, contained and recovered and who owns response. Keep minimal redacted operation/release evidence. Tested restore, revocation and emergency pause controls matter when the feature depends on them.

Completion: important trust/failure routes have useful evidence, material findings are resolved or explicitly accounted for, and operational claims match the environment exercised.

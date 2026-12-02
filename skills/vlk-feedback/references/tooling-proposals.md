# Propose a shared tooling improvement

Keep domain-specific policy in the adopting project. A reusable VLK proposal needs a stable invariant, concrete benefit to other consumers, and a defensible false-positive boundary. Syntax conventions may fit lint; domain behavior, runtime integration, and subjective taste usually need different mechanisms.

Fix or address the local feedback gap within the task's scope. Then search both open and closed issues in [VLK tooling](https://github.com/VLK-STUDIO/tooling/issues), including related rule names, symptoms, and earlier rejected approaches. Reuse an existing discussion when it covers the same proposal.

Prepare a concrete issue containing:

- The invariant and the failure the existing feedback missed.
- A minimal public reproducer, expected behavior, and observed behavior.
- The appropriate enforcement mechanism and why it belongs in shared tooling.
- Valid cases, necessary exceptions, compatibility concerns, and potential false positives.
- Relevant tool versions and the checks actually exercised.

Use generic examples and public package entry points. Remove adopting-project code, identifiers, private links, records, paths, and credentials from the reproducer.

File the deduplicated proposal autonomously when the adopting project's existing contribution authorization permits it. Otherwise present the complete ready-to-submit draft for approval. Installing this skill does not itself grant external contribution permission. Dependency bugs belong with the dependency's publisher and its contribution workflow.

Completion: the proposal has a correct destination, evidence, an existing-issue determination, and an accurately reported submission or draft status.

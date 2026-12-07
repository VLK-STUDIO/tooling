---
name: vlk-engineering
description: Plan, implement or review software changes using cohesive ownership, public contracts, trusted boundaries and evidence of the complete affected workflow.
license: |
  MIT License

  Copyright (c) 2026 VLK Studio
  Copyright (c) 2026 Lauren Tan

  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:

  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
---

# Deliver a scoped change

Use the adopting project's vocabulary, domain records, stack and accepted decisions. Keep requirements, proposals and deferrals distinct. Preserve its contribution and release authorization; implementation does not authorize merging, publication or deployment.

Deliver excellent output for the agreed scope. Review correctness, performance, design, usability, coding-agent DX and architecture where applicable. Passing checks establishes a baseline; refine the actual result against the accepted criteria.

## Frame the work

For a feature, consequential change or work spanning sessions, read [development process](references/development-process.md). Establish the intended outcome, owning capability, affected human and agent workflows, authority/data boundaries and acceptance evidence. Small understood changes can proceed directly.

When wording admits different problems or an unfamiliar pattern could change the design, read [problem framing](references/problem-framing.md). Resolve only unknowns that change the next decision. Reuse accepted choices and existing project records.

## Model ownership and boundaries

- Use **information hiding**: a capability owns its decisions and exposes public behavior, not implementation details. Keep behavior that changes together cohesive. Responsibility names, explicit exports and declared dependencies make that ownership discoverable. A package needs concrete consumers and a useful runtime or authority boundary; a line ceiling alone does not justify fragmentation.
- Use schemas for request, response and persisted transitions. Share validation and typed outcomes across human, API, CLI and agent adapters. Keep validation failure, denial, unavailability and partial completion distinguishable. Enforce agreed browser/server and package boundaries from the project's actual domain.
- Apply **complete mediation**: check current actor/resource permissions at trusted execution for every protected operation, including retries and queued work. UI capabilities and token claims are snapshots. Keep mutable authorization state scoped to its actor.
- Model pending, confirmed, failed and partially applied outcomes. Acknowledgement can precede business completion. Durable external coordination needs operation identity, transactional state/event capture, idempotency, ordering and reconciliation under the actual storage/provider guarantees.
- Prefer **structural correction**: eliminate a failure through ownership or representation, then enforce a stable invariant. Retain judgment guidance and constraints whose enforcement does not reach consumers. Verify valid cases before proposing a general rule.

For identity, sensitive data, privileged integrations or untrusted agent inputs, read [security boundaries](references/security-boundaries.md). Diagnostics expose approved minimal categories and state, excluding credentials, personal records and raw provider payloads.

## Apply the relevant method

Prefer zero or one parameter, braces and early exits. Public declarations usually come first; preserve initializer dependencies. Avoid positional tuples used to evade parameter limits. Read [quality conventions](references/quality.md) for lint, formatting and exact justified exceptions. Export ordering, cohesion and useEffect guidance remain judgment, not new custom rules.

Read matching installed library docs/types before version-sensitive integration. Accepted project choices outrank dated catalogs. Application stacks remain optional.

- Retries, cancellation, stale responses or partial success: [asynchronous state](references/asynchronous-state.md).
- Changed public contracts, persistence, indirect consumers or lifecycle assumptions: [change impact](references/change-impact.md).
- Effect or schema-first services: [backend guidance](references/backend.md).
- React/TanStack work: [frontend guidance](references/frontend.md).
- UI direction, motion, visual refinement or recurring design corrections: [product craft](references/product-craft.md).
- Human/agent capability discovery or MCP/WebMCP decisions: [agent interfaces](references/agent-interfaces.md).
- Public content, SEO/AEO/GEO or structured data: [public discovery](references/public-discovery.md).
- A meaningful workflow where interpretation, generation or proactivity could help: [AI-native experiences](references/ai-native-experiences.md). Select AI for demonstrated benefit with user control and truthful outcomes.

## Verify and retain the result

Use installed vlk-verification for missing checks, runtime evidence or product review. Exercise the complete affected success, denial, failure and recovery paths. Unit, protocol and simulated editor evidence establish different claims from live providers, deployment or extension-host saves.

Use installed vlk-council when competing directions or consequential uncertainty earns independent evaluation. Use installed vlk-feedback for VLK-caused friction or an observed shared improvement opportunity. When a companion is unavailable, apply the relevant project criteria directly and report the evidence limit.

Completion: the delivered workflow satisfies its criteria with current evidence; findings are resolved or explicitly accounted for; confirmed learning, owned artifacts and the next authorized action are discoverable.

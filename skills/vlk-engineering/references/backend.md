# Effect backend projects

When the adopting project chooses Effect, prefer services/layers for authority and resources, schema-first contracts and typed errors. Read installed matching documentation and source for the Effect version in use; Effect major versions and integration helpers are not interchangeable.

Own resources and cancellation in the request or operation scope. Preserve transactional context through persistence and authorization checks. Keep Promise/Web adapters at supported library boundaries, retaining body, headers, streaming, cancellation and cleanup behavior. A compatible version pin does not prove that a conventional database adapter accepts a native Effect database object.

Use one authoritative domain execution path across user and agent interfaces. Keep mutable permission factories private and avoid per-user state shared across requests. Inspect the permission library's installed integration rather than inventing an adapter. Authentication establishes identity; the project's authorization rules still govern the operation and resource.

For coordinated mutations, distinguish initiation, durable capture, delivery and final application. Validate retries and crash/resume behavior where correctness depends on them. Select concurrency, queue placement, freshness and outage policy from the actual project requirements rather than inheriting another project's deployment or identity policy.

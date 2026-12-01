# Asynchronous state and outcomes

Review each workflow by its observable states, the authority that owns them and the transitions that can race. Keep protocol, resource and durable business state distinct. Prefer the chosen library's state/resources where they express the requirement; explicit domain state earns its complexity when it survives retries, restarts or concurrent actors.

## Concurrency and stale results

Bind results to the operation or revision they belong to. A late response must not overwrite a newer draft or completed UI state. A queued task must establish that its generation or lease still owns the mutation before applying it. Select transactions, locks, conditional updates or fences from the storage/runtime guarantees rather than treating an in-memory flag as cross-process coordination.

When a request captures user input, keep that snapshot separate from currently edited input. Clear or reconcile only the matching draft. Scope caches and collections to the current actor; an unavailable authoritative read must not silently become a positive decision from stale presentation data.

## Partial success and retries

Distinguish starting work, committing state, acknowledging delivery and completing an external effect. Return confirmed changes accurately when a later step fails. Make safe resumption explicit; use idempotency or deduplication where repeating work would create a second mutation. An interrupted fiber or aborted HTTP request does not roll back a provider operation already submitted.

Define deadline and attempt accounting from the workflow's accepted policy. A retry must not silently reset a budget, extend a lifetime or erase a recorded failed attempt through transaction rollback. Preserve the distinction between denial, validation failure, unavailable authority and an unknown external outcome.

## Verification

Exercise the races the design claims to handle: delayed older results, concurrent attempts, expired leases, cancellation, failure after commit and restart/resume. Use disposable state and controlled clocks/providers when appropriate. Validate transitions at the real adapter boundary; isolated helper tests alone do not establish end-to-end ownership or cleanup.

Attempt cleanup for every owned resource even if another cleanup fails. Capture the resource/process instance being stopped so later replacement cannot be affected. Bound shutdown waits, retain meaningful failures and keep user-visible completion separate from auxiliary logging failures.

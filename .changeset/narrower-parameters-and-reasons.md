---
"@vlkoss/oxc": minor
---

Limit parameters only for functions your project designs, and accept comments that state a reason.

- The new vlk/single-parameter-functions rule replaces max-params in the preset. Library callbacks, overrides and functions with a named type keep their parameters.
- A rest parameter typed as a tuple of several inputs is now an error.
- vlk/no-comments accepts comments that start with Why: and @ts-expect-error with a description.

What you must change:

- Remove max-params suppressions. The preset reports them as unused.
- Replace rest tuples with ordinary parameters.
- Suppress vlk/single-parameter-functions instead of max-params where an exception remains. If your configuration sets max-params, configure the new rule instead.

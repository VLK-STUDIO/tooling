# @vlkoss/oxc

## 0.2.1

### Patch Changes

- 68765a1: Close three gaps in the parameter and comment rules.

  - vlk/single-parameter-functions no longer reports the callbacks that follow the main function in Effect.fn and Effect.fnUntraced. Remove suppressions you added for them.
  - It now reports rest tuples marked readonly.
  - vlk/no-comments now reports @ts-ignore, @ts-nocheck and undescribed @ts-expect-error directly under or inside a Why: comment.

## 0.2.0

### Minor Changes

- 77c8855: Limit parameters only for functions your project designs, and accept comments that state a reason.

  - The new vlk/single-parameter-functions rule replaces max-params in the preset. Library callbacks, overrides and functions with a named type keep their parameters.
  - A rest parameter typed as a tuple of several inputs is now an error.
  - vlk/no-comments accepts comments that start with Why: and @ts-expect-error with a description.

  What you must change:

  - Remove max-params suppressions. The preset reports them as unused.
  - Replace rest tuples with ordinary parameters.
  - Suppress vlk/single-parameter-functions instead of max-params where an exception remains. If your configuration sets max-params, configure the new rule instead.

### Patch Changes

- 59ba213: Update the package README with published npm installation instructions and the companion engineering skill on skills.sh.

## 0.1.0

### Initial release

- Four custom Oxlint rules for local else/comment exceptions, justified suppressions and TypeScript signatures.
- A composable lint preset with native correctness, parameter, brace, physical-line and import checks.
- A formatter preset using two spaces and LF, plus opt-in React correctness settings.
- Built JavaScript and declaration exports, with matching Oxc peer versions and MIT licensing.

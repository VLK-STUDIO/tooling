---
"@vlkoss/oxc": patch
---

Close three gaps in the parameter and comment rules.

- vlk/single-parameter-functions no longer reports the callbacks that follow the main function in Effect.fn and Effect.fnUntraced. Remove suppressions you added for them.
- It now reports rest tuples marked readonly.
- vlk/no-comments now reports @ts-ignore, @ts-nocheck and undescribed @ts-expect-error directly under or inside a Why: comment.

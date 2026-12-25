import { definePlugin } from "@oxlint/plugins";
import { justifiedSuppressions } from "./rules/justified-suppressions.ts";
import { noElse } from "./rules/no-else.ts";
import { noComments } from "./rules/no-comments.ts";
import { singleParameterFunctions } from "./rules/single-parameter-functions.ts";
import { singleParameterSignatures } from "./rules/single-parameter-signatures.ts";

export default definePlugin({
  meta: { name: "vlk" },
  rules: {
    "no-else": noElse,
    "no-comments": noComments,
    "justified-suppressions": justifiedSuppressions,
    "single-parameter-functions": singleParameterFunctions,
    "single-parameter-signatures": singleParameterSignatures,
  },
});

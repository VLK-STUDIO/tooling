import { defineRule } from "@oxlint/plugins";
import { parseLintDirective } from "../lint-directives.ts";

export const justifiedSuppressions = defineRule({
  meta: {
    type: "problem",
    schema: [],
    messages: {
      specifyRules:
        "Name the specific rules being suppressed; blanket lint disables are not allowed.",
      explain:
        "Explain the exception after --. Describe the actual library requirement or readability trade-off.",
      localElse: "An else exception must use disable-next-line or disable-line for no-else.",
      localComment:
        "A comment exception must use disable-next-line or disable-line for no-comments.",
    },
  },
  create(context) {
    const separator = context.id.lastIndexOf("/");
    const namespace = separator < 0 ? "vlk" : context.id.slice(0, separator);
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          const directive = parseLintDirective(comment.value);
          if (!directive || directive.kind === "enable") {
            continue;
          }
          if (directive.rules.length === 0) {
            context.report({ node: comment, messageId: "specifyRules" });
          }
          if (!directive.reason.trim()) {
            context.report({ node: comment, messageId: "explain" });
          }
          if (directive.kind === "disable" && directive.rules.includes(namespace + "/no-else")) {
            context.report({ node: comment, messageId: "localElse" });
          }
          if (
            directive.kind === "disable" &&
            directive.rules.includes(namespace + "/no-comments")
          ) {
            context.report({ node: comment, messageId: "localComment" });
          }
        }
      },
    };
  },
});

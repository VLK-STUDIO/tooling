import { defineRule, type Comment, type ESTree } from "@oxlint/plugins";
import { parseLintDirective } from "../lint-directives.ts";

export const noComments = defineRule({
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      expressInCode:
        "Express this explanation through clear names, types, or smaller functions. If the comment preserves essential external or security reasoning, suppress this no-comments rule locally with a specific -- explanation.",
    },
  },
  create(context) {
    const pureAnnotations = new Set<number>();
    const recordPureAnnotations = (node: ESTree.CallExpression | ESTree.NewExpression) => {
      for (const comment of context.sourceCode.getCommentsBefore(node)) {
        if (isPureAnnotation(comment)) {
          pureAnnotations.add(comment.range[0]);
        }
      }
    };
    return {
      CallExpression: recordPureAnnotations,
      NewExpression: recordPureAnnotations,
      "Program:exit"() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (
            comment.type === "Shebang" ||
            parseLintDirective(comment.value) !== undefined ||
            pureAnnotations.has(comment.range[0])
          ) {
            continue;
          }
          context.report({ node: comment, messageId: "expressInCode" });
        }
      },
    };
  },
});

function isPureAnnotation(comment: Comment) {
  return comment.type === "Block" && /^[@#]__PURE__$/.test(comment.value.trim());
}

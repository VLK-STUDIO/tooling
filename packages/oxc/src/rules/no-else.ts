import { defineRule } from "@oxlint/plugins";

export const noElse = defineRule({
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      preferGuard:
        "Prefer a guard clause or a smaller function. If an else is clearer, suppress this no-else rule on this line with a specific -- explanation.",
    },
  },
  create(context) {
    return {
      IfStatement(node) {
        if (!node.alternate) {
          return;
        }
        context.report({
          node: context.sourceCode.getTokenBefore(node.alternate) ?? node.alternate,
          messageId: "preferGuard",
        });
      },
    };
  },
});

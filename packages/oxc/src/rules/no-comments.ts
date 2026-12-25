import { defineRule, type Comment, type ESTree } from "@oxlint/plugins";
import { parseLintDirective } from "../lint-directives.ts";

export const noComments = defineRule({
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      expressInCode:
        "Express this through clear names, types, or smaller functions. If it records a reason or outside constraint the code cannot show, start the comment with Why: and state it.",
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
        let reason: Comment | undefined;
        for (const comment of context.sourceCode.getAllComments()) {
          if (statesReason(comment) || (reason && continuesReason({ comment, reason }))) {
            reason = comment;
            continue;
          }
          reason = undefined;
          if (
            comment.type === "Shebang" ||
            parseLintDirective(comment.value) !== undefined ||
            pureAnnotations.has(comment.range[0]) ||
            isExplainedTypeError(comment)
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

function statesReason(comment: Comment) {
  return (
    comment.type !== "Shebang" &&
    /^[\s*]*Why: *\S/.test(comment.value) &&
    !hasTypeDirective(comment)
  );
}

function continuesReason({ comment, reason }: { comment: Comment; reason: Comment }) {
  return (
    comment.type === "Line" &&
    reason.type === "Line" &&
    comment.loc.start.line === reason.loc.end.line + 1 &&
    comment.loc.start.column === reason.loc.start.column &&
    !hasTypeDirective(comment)
  );
}

function hasTypeDirective(comment: Comment) {
  return /^[\s/*]*@ts-(?:ignore|nocheck|expect-error)\b/m.test(comment.value);
}

function isExplainedTypeError(comment: Comment) {
  return /^\s*@ts-expect-error\b[^\p{L}]*\p{L}/u.test(comment.value);
}

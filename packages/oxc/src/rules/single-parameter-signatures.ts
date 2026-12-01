import { defineRule, type ESTree } from "@oxlint/plugins";

export const singleParameterSignatures = defineRule({
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      encapsulate:
        "Use one object parameter for this signature's inputs. A required library signature needs a local, explained exception.",
    },
  },
  create(context) {
    const check = (
      node:
        | ESTree.TSMethodSignature
        | ESTree.TSCallSignatureDeclaration
        | ESTree.TSConstructSignatureDeclaration,
    ) => {
      const parameters = node.params.filter(
        (parameter) => !(parameter.type === "Identifier" && parameter.name === "this"),
      );
      if (parameters.length > 1) {
        context.report({ node, messageId: "encapsulate" });
      }
    };
    return {
      TSMethodSignature: check,
      TSCallSignatureDeclaration: check,
      TSConstructSignatureDeclaration: check,
    };
  },
});

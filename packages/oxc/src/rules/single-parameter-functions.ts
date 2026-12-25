import { defineRule, type ESTree } from "@oxlint/plugins";

type FunctionNode = ESTree.Function | ESTree.ArrowFunctionExpression;

export const singleParameterFunctions = defineRule({
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      encapsulate:
        "Use one object parameter for this function's inputs. If a library calls it with these parameters, pass it directly or give it the library's type.",
      declareDirectly:
        "Declare these parameters directly instead of a rest tuple. A callback whose shape a library fixes can take several parameters.",
    },
  },
  create(context) {
    const check = (node: FunctionNode) => {
      if (hasRestTuple(node)) {
        context.report({ node, messageId: "declareDirectly" });
        return;
      }
      if (countParameters(node.params) > 1 && !hasExternalShape(node)) {
        context.report({ node, messageId: "encapsulate" });
      }
    };
    return {
      FunctionDeclaration: check,
      FunctionExpression: check,
      ArrowFunctionExpression: check,
      TSEmptyBodyFunctionExpression: check,
    };
  },
});

function countParameters(parameters: readonly ESTree.Node[]) {
  return parameters.filter(
    (parameter) => !(parameter.type === "Identifier" && parameter.name === "this"),
  ).length;
}

function hasRestTuple(node: FunctionNode) {
  const last: ESTree.Node | undefined = node.params.at(-1);
  if (last?.type !== "RestElement") {
    return false;
  }
  const annotation = last.typeAnnotation?.typeAnnotation;
  const type = annotation?.type === "TSTypeOperator" ? annotation.typeAnnotation : annotation;
  return type?.type === "TSTupleType" && type.elementTypes.length > 1;
}

function hasExternalShape(node: FunctionNode) {
  let child: ESTree.Node = node;
  let parent: ESTree.Node | null = node.parent;
  while (parent && passesValueThrough(parent)) {
    child = parent;
    parent = parent.parent;
  }
  if (!parent) {
    return false;
  }
  if (parent.type === "CallExpression" || parent.type === "NewExpression") {
    return isExternalArgument({ call: parent, node: child });
  }
  if (parent.type === "ArrowFunctionExpression") {
    return returnsNamedType(parent);
  }
  if (parent.type === "ReturnStatement") {
    return returnsNamedType(enclosingFunction(parent));
  }
  return declaresShape(parent);
}

function passesValueThrough(node: ESTree.Node) {
  return [
    "ArrayExpression",
    "ConditionalExpression",
    "LogicalExpression",
    "ObjectExpression",
    "ParenthesizedExpression",
    "Property",
    "SpreadElement",
    "TSNonNullExpression",
  ].includes(node.type);
}

function declaresShape(node: ESTree.Node) {
  switch (node.type) {
    case "JSXExpressionContainer":
    case "AssignmentPattern":
      return true;
    case "TSAsExpression":
    case "TSSatisfiesExpression":
      return isNamedType(node.typeAnnotation);
    case "VariableDeclarator":
      return isNamedType(node.id.typeAnnotation?.typeAnnotation);
    case "PropertyDefinition":
      return node.override || isNamedType(node.typeAnnotation?.typeAnnotation);
    case "MethodDefinition":
      return node.override;
    case "AssignmentExpression":
      return node.left.type === "MemberExpression";
    default:
      return false;
  }
}

function isExternalArgument({
  call,
  node,
}: {
  call: ESTree.CallExpression | ESTree.NewExpression;
  node: ESTree.Node;
}) {
  const isArgument = call.arguments.some((argument) => argument === node);
  return isArgument && !(keepsShape(call) && node === ownFunction(call));
}

function ownFunction(call: ESTree.CallExpression | ESTree.NewExpression) {
  return call.arguments.find((argument) => argument.type !== "ObjectExpression");
}

function keepsShape(call: ESTree.CallExpression | ESTree.NewExpression) {
  const named = call.callee.type === "CallExpression" ? call.callee.callee : call.callee;
  if (named.type === "Identifier") {
    return named === call.callee && isReactWrapper(named.name);
  }
  if (
    named.type !== "MemberExpression" ||
    named.object.type !== "Identifier" ||
    named.property.type !== "Identifier"
  ) {
    return false;
  }
  if (named.object.name === "Effect") {
    return named.property.name === "fn" || named.property.name === "fnUntraced";
  }
  return (
    named === call.callee && named.object.name === "React" && isReactWrapper(named.property.name)
  );
}

function isReactWrapper(name: string) {
  return name === "useCallback" || name === "useEffectEvent" || name === "cache";
}

function enclosingFunction(node: ESTree.Node) {
  let current: ESTree.Node | null = node.parent;
  while (current) {
    if (
      current.type === "ArrowFunctionExpression" ||
      current.type === "FunctionDeclaration" ||
      current.type === "FunctionExpression"
    ) {
      return current;
    }
    current = current.parent;
  }
}

function returnsNamedType(node: FunctionNode | undefined) {
  return isNamedType(node?.returnType?.typeAnnotation);
}

function isNamedType(type: ESTree.TSType | null | undefined) {
  return type !== null && type !== undefined && type.type !== "TSFunctionType";
}

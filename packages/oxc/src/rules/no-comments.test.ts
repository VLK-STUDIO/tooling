import { createRuleTester } from "../../test/rule-tester.ts";
import { noComments } from "./no-comments.ts";

createRuleTester().run("no-comments", noComments, {
  valid: [
    "export function read(input: string) { return input; }",
    "const address = 'https://example.test'; const text = '/* literal */';",
    "// oxlint-disable-next-line max-params -- Array.sort requires separate left and right inputs.\nconst compare = (left, right) => left - right;",
    "/* eslint-disable max-lines -- A complete recorded fixture requires an exception. */",
    "/* eslint-enable max-lines */",
    "#!/usr/bin/env node\nrun();",
    "const value = /*#__PURE__*/ create();",
    "const value = /* @__PURE__ */ new Client();",
  ],
  invalid: [
    { code: "// Read the value.\nconst value = read();", errors: [{ messageId: "expressInCode" }] },
    { code: "const value = read(); // Read the value.", errors: [{ messageId: "expressInCode" }] },
    {
      code: "/* Implementation details. */ const value = read();",
      errors: [{ messageId: "expressInCode" }],
    },
    { code: "/** Reads a value. */ function read() {}", errors: [{ messageId: "expressInCode" }] },
    {
      filename: "view.tsx",
      code: "const view = <div>{/* Explain the view. */}</div>;",
      errors: [{ messageId: "expressInCode" }],
    },
    { code: "// @ts-ignore\nread();", errors: [{ messageId: "expressInCode" }] },
    {
      code: "// oxlint-disabled is ordinary prose.\nread();",
      errors: [{ messageId: "expressInCode" }],
    },
    { code: "/*#__PURE__*/ const value = 1;", errors: [{ messageId: "expressInCode" }] },
    { code: "const value = 1; // #__PURE__", errors: [{ messageId: "expressInCode" }] },
    {
      filename: "view.tsx",
      code: "const view = <div>{/*#__PURE__*/}</div>;",
      errors: [{ messageId: "expressInCode" }],
    },
    { code: "/*#__PURE__ explanation */ create();", errors: [{ messageId: "expressInCode" }] },
  ],
});

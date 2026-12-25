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
    "// Why: a provider timeout can follow a committed change.\nconst value = read();",
    "// Why: a provider timeout can follow a committed change,\n// so the caller reads the state back before a retry.\nconst value = read();",
    "const value = read(); // Why: the provider caches this for a minute.",
    "/** Why: the provider rejects parallel requests. */\nfunction read() {}",
    {
      filename: "view.tsx",
      code: "const view = <div>{/* Why: Safari ignores this gap. */}</div>;",
    },
    "// @ts-expect-error The published types omit this option.\nread({ retry: true });",
    "// Why: rate limits.\n// @ts-expect-error The published types omit this option.\nread({ retry: true });",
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
    { code: "// @ts-ignore The types are wrong.\nread();", errors: 1 },
    { code: "// @ts-expect-error\nread();", errors: 1 },
    { code: "// Why: rate limits.\n// @ts-ignore\nread();", errors: 1 },
    { code: "// Why: rate limits.\n/// @ts-ignore\nread();", errors: 1 },
    { code: "// Why: rate limits.\n// @ts-expect-error\nread();", errors: 1 },
    { code: "/* Why: rate limits.\n * @ts-ignore */\nread();", errors: 1 },
    { code: "// @ts-expect-error --\nread();", errors: 1 },
    { code: "// Why:\nread();", errors: 1 },
    { code: "// Why does this work?\nread();", errors: 1 },
    { code: "// Why: rate limits.\n\n// Read the value.\nread();", errors: 1 },
    { code: "// Why: rate limits.\nread(); // Read the value.", errors: 1 },
    { code: "// Read the value.\n// Why: rate limits.\nread();", errors: 1 },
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

import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterEach, expect, it } from "vitest";

const root = resolve(import.meta.dirname, "../../..");
const directories: string[] = [];
afterEach(async () => {
  await Promise.all(
    directories.splice(0).map((path) => rm(path, { recursive: true, force: true })),
  );
});

function lint({
  code,
  filename = "fixture.ts",
  fix = false,
}: {
  code: string;
  filename?: string;
  fix?: boolean;
}) {
  const directory = mkdtempSync(join(tmpdir(), "vlk-lint-"));
  directories.push(directory);
  const file = join(directory, filename);
  writeFileSync(file, code);
  const result = spawnSync(
    "pnpm",
    [
      "exec",
      "oxlint",
      "--config",
      join(root, "oxlint.config.ts"),
      "--format",
      "json",
      ...(fix ? ["--fix"] : []),
      file,
    ],
    { cwd: root, encoding: "utf8" },
  );
  if (result.error) {
    throw result.error;
  }
  const output = JSON.parse(result.stdout) as { diagnostics: { code: string; message: string }[] };
  return {
    status: result.status,
    codes: output.diagnostics.map((diagnostic) => diagnostic.code),
    diagnostics: output.diagnostics,
    output: readFileSync(file, "utf8"),
  };
}

it("accepts zero/one parameter and rejects multiple inputs in implementations and interface signatures", () => {
  expect(
    lint({
      code: "export function empty() {} export function read(input: { key: string; environment: string }) { return input.key; }",
    }).status,
  ).toBe(0);
  expect(
    lint({
      code: "export function read(key: string, environment: string) { return key + environment; }",
    }).codes,
  ).toContain("vlk(single-parameter-functions)");
  expect(
    lint({ code: "export interface Port { read(key: string, environment: string): void; }" }).codes,
  ).toContain("vlk(single-parameter-signatures)");
});

it("accepts callbacks whose parameters a library fixes and rejects rest tuples", () => {
  expect(
    lint({ code: "export const order = [2, 1].sort((left, right) => left - right);" }),
  ).toMatchObject({ status: 0 });
  expect(
    lint({
      code: "export const order = [2, 1].sort((...pair: [number, number]) => pair[0] - pair[1]);",
    }).codes,
  ).toContain("vlk(single-parameter-functions)");
});

it("requires braces for conditions and loops", () => {
  const result = lint({
    code: "export function run(enabled: boolean) { if (enabled) return 1; for (const item of [1]) console.log(item); return 0; }",
  });
  expect(result.codes).toContain("eslint(curly)");
  expect(result.status).toBe(1);
});

it("enforces a 700-line physical limit without counting a final newline as a new line", () => {
  expect(
    lint({ code: Array.from({ length: 700 }, () => "void 0;").join("\n") + "\n" }).status,
  ).toBe(0);
  expect(
    lint({ code: Array.from({ length: 701 }, () => "void 0;").join("\n") + "\n" }).codes,
  ).toContain("eslint(max-lines)");
});

it("accepts a local justified else and rejects missing or blanket explanations", () => {
  const header =
    "export function run(enabled: boolean) { let outcome = 0; if (enabled) { outcome = 1; }\n";
  const branch = "else { outcome = 2; } return outcome; }";
  expect(
    lint({
      code:
        header +
        "// oxlint-disable-next-line vlk/no-else -- Both branches assign an outcome before returning.\n" +
        branch,
    }).status,
  ).toBe(0);
  expect(
    lint({ code: header + "// oxlint-disable-next-line vlk/no-else\n" + branch }).codes,
  ).toContain("vlk(justified-suppressions)");
  expect(
    lint({
      code: "/* oxlint-disable vlk/no-else -- This entire file is special. */\n" + header + branch,
    }).codes,
  ).toContain("vlk(justified-suppressions)");
});

it("reports a stale exception after the violation is removed", () => {
  const result = lint({
    code: "// oxlint-disable-next-line vlk/single-parameter-functions -- External callback requires two inputs.\nexport function read(input: string) { return input; }",
  });
  expect(result.status).toBe(1);
  expect(
    result.diagnostics.some((diagnostic) => diagnostic.message.toLowerCase().includes("unused")),
  ).toBe(true);
});

it("allows initialization dependencies before exported declarations", () => {
  expect(
    lint({
      code: 'export function value() { return prefix(); } function prefix() { return "ok"; }',
    }).status,
  ).toBe(0);
  expect(lint({ code: 'const prefix = "ok"; export const value = prefix + "!";' }).status).toBe(0);
});

it("rejects ordinary comments and accepts comment-like strings", () => {
  for (const code of [
    "// Explanation.\nexport const value = 1;",
    "export const value = 1; /* Explanation. */",
    "/** Explanation. */ export const value = 1;",
  ]) {
    expect(lint({ code }).codes).toContain("vlk(no-comments)");
  }
  expect(
    lint({
      code: 'export const address = "https://example.test"; export const text = "/* literal */";',
    }).status,
  ).toBe(0);
  expect(
    lint({
      filename: "fixture.tsx",
      code: "export const View = () => <div>{/* Explanation. */}</div>;",
    }).codes,
  ).toContain("vlk(no-comments)");
});

it("accepts comments that state a reason and described type exceptions", () => {
  expect(
    lint({
      code: "// Why: a provider timeout can follow a committed change,\n// so a retry must read the state back first.\nexport const value = 1;",
    }).status,
  ).toBe(0);
  expect(
    lint({
      code: "// @ts-expect-error The published types omit this option.\nexport const value: string = 1;",
    }).status,
  ).toBe(0);
});

it("accepts local justified comment exceptions and rejects broad or unexplained ones", () => {
  const explanation = "// A timeout can follow a committed mutation.\nexport const value = 1;";
  expect(
    lint({
      code:
        "// oxlint-disable-next-line vlk/no-comments -- Records provider failure semantics that naming cannot express.\n" +
        explanation,
    }).status,
  ).toBe(0);
  expect(
    lint({ code: "// oxlint-disable-next-line vlk/no-comments\n" + explanation }).codes,
  ).toContain("vlk(justified-suppressions)");
  expect(
    lint({
      code:
        "/* oxlint-disable vlk/no-comments -- This whole file needs explanations. */\n" +
        explanation,
    }).codes,
  ).toContain("vlk(justified-suppressions)");
  expect(
    lint({
      code: "/* Provider timeout semantics are external. */ // oxlint-disable-line vlk/no-comments -- Preserves the documented provider guarantee.\nexport const value = 1;",
    }).status,
  ).toBe(0);
});

it("reports a stale comment exception and restricts build annotation allowances", () => {
  const stale = lint({
    code: "// oxlint-disable-next-line vlk/no-comments -- Records external semantics.\nexport const value = 1;",
  });
  expect(stale.status).toBe(1);
  expect(
    stale.diagnostics.some((diagnostic) => diagnostic.message.toLowerCase().includes("unused")),
  ).toBe(true);
  expect(lint({ code: "export const value = /*#__PURE__*/ Math.max(1, 2);" }).status).toBe(0);
  expect(lint({ code: "export const value = /* @__PURE__ */ new Date(0);" }).status).toBe(0);
  expect(lint({ code: "export const value = /*#__PURE__*/ 1;" }).codes).toContain(
    "vlk(no-comments)",
  );
  expect(lint({ code: "// @ts-ignore\nexport const value = 1;" }).codes).toContain(
    "vlk(no-comments)",
  );
});

it("keeps the explanation available for a deliberate rewrite when automatic fixes are requested", () => {
  const code = "// A timeout can follow a committed provider mutation.\nexport const value = 1;";
  const result = lint({ code, fix: true });
  expect(result.status).toBe(1);
  expect(result.codes).toContain("vlk(no-comments)");
  expect(result.output).toBe(code);
});

it("rejects unnamed disables even when they would suppress the custom justification rule", () => {
  for (const code of [
    "/* oxlint-disable -- Blanket exception. */\nexport const value = 1;",
    "// eslint-disable-next-line -- Blanket exception.\nexport function read(left: number, right: number) { return left + right; }",
    "export const value = 1; // oxlint-disable-line -- Blanket exception.",
  ]) {
    const result = lint({ code });
    expect(result.status).toBe(1);
    expect(result.codes).toContain("unicorn(no-abusive-eslint-disable)");
  }
});

it("counts physical blank lines and rejects explicit any", () => {
  expect(lint({ code: "export const value = 1;\n" + "\n".repeat(700) }).codes).toContain(
    "eslint(max-lines)",
  );
  expect(lint({ code: "export function read(input: any) { return input; }" }).codes).toContain(
    "typescript(no-explicit-any)",
  );
});

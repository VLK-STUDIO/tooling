import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { applyTextEdits, documentEnd, LanguageServer, type TextEdit } from "./lsp-client.ts";

const root = resolve(import.meta.dirname, "../../..");
const temporary = mkdtempSync(join(tmpdir(), "vlk-distribution-"));

try {
  const providedArchive = process.argv[2];
  const archive = providedArchive ? resolve(providedArchive) : packFixtureArchive();
  run({
    command: process.execPath,
    args: [join(root, "scripts/check-public-content.ts"), archive],
    cwd: root,
  });
  const files = run({ command: "tar", args: ["-tzf", archive], cwd: temporary })
    .stdout.trim()
    .split("\n");
  assert(files.includes("package/dist/index.js"));
  assert(files.includes("package/dist/index.d.ts"));
  for (const entry of ["lint-config", "formatter-config", "react-config"]) {
    assert(files.includes("package/dist/" + entry + ".js"));
    assert(files.includes("package/dist/" + entry + ".d.ts"));
  }
  const manifest = JSON.parse(
    run({ command: "tar", args: ["-xOf", archive, "package/package.json"], cwd: temporary }).stdout,
  ) as {
    name: string;
    license: string;
    dependencies: Record<string, string>;
    peerDependencies: Record<string, string>;
    private?: boolean;
  };
  assert.equal(manifest.name, "@vlkoss/oxc");
  assert.equal(manifest.license, "MIT");
  assert(files.includes("package/LICENSE"));
  assert(files.includes("package/CHANGELOG.md"));
  assert.equal(
    run({ command: "tar", args: ["-xOf", archive, "package/LICENSE"], cwd: temporary }).stdout,
    readFileSync(join(root, "LICENSE"), "utf8"),
  );
  assert.notEqual(manifest.private, true);
  assert.deepEqual(manifest.dependencies, { "@oxlint/plugins": "1.95.0" });
  assert.deepEqual(manifest.peerDependencies, { oxlint: "1.95.0", oxfmt: "0.80.0" });
  for (const file of files.filter((name) => name.startsWith("package/dist/"))) {
    const content = run({ command: "tar", args: ["-xOf", archive, file], cwd: temporary }).stdout;
    assert(
      !content.includes("/Users/") &&
        !content.includes("node_modules/") &&
        !content.includes('from "effect"'),
    );
  }
  assert(
    files.every((file) =>
      /^package\/(?:package\.json|README\.md|NOTICE\.md|CHANGELOG\.md|LICENSE|dist\/[\w/-]+\.(?:js|d\.ts))$/.test(
        file,
      ),
    ),
  );
  for (const manager of ["npm", "pnpm"] as const) {
    await consumer({ manager, archive });
  }
  console.log(
    "Packed npm and pnpm consumers passed: exports, types, presets, aliases, diagnostics, safe fixes and formatting.",
  );
} finally {
  rmSync(temporary, { recursive: true, force: true });
}

function packFixtureArchive() {
  run({
    command: "npm",
    args: ["pack", "--ignore-scripts", "--pack-destination", temporary],
    cwd: join(root, "packages/oxc"),
  });
  const filename = readdirSync(temporary).find((name) => name.endsWith(".tgz"));
  assert(filename, "Packing did not produce an archive.");
  return join(temporary, filename);
}

async function consumer({ manager, archive }: { manager: "npm" | "pnpm"; archive: string }) {
  const cwd = join(temporary, manager);
  run({ command: "mkdir", args: [cwd], cwd: temporary });
  const rootManifest = JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as {
    scripts: Record<string, string>;
    packageManager: string;
  };
  writeFileSync(
    join(cwd, "package.json"),
    JSON.stringify({
      name: "consumer",
      private: true,
      type: "module",
      workspaces: ["packages/*"],
      packageManager: manager === "pnpm" ? rootManifest.packageManager : "npm@12.2.2",
      scripts: {
        fix: rootManifest.scripts.fix,
        "lint:fix": "oxlint --deny-warnings --fix fixture.ts",
        format: "oxfmt fixture.ts",
      },
      devDependencies: {
        "@vlkoss/oxc": "file:" + archive,
        oxlint: "1.95.0",
        oxfmt: "0.80.0",
        typescript: "7.0.2",
        turbo: "2.11.13",
      },
    }),
  );
  if (manager === "pnpm") {
    writeFileSync(
      join(cwd, "pnpm-workspace.yaml"),
      "packages:\n  - packages/*\nautoInstallPeers: false\nstrictPeerDependencies: true\n",
    );
  }
  run({ command: manager, args: ["install", "--ignore-scripts"], cwd });
  writeFileSync(
    join(cwd, "oxlint.config.ts"),
    'import { defineConfig } from "oxlint"; import vlk from "@vlkoss/oxc/lint-config"; export default defineConfig({ extends: [vlk] });',
  );
  writeFileSync(
    join(cwd, "oxfmt.config.ts"),
    'import { defineConfig } from "oxfmt"; import vlk from "@vlkoss/oxc/formatter-config"; export default defineConfig({ ...vlk, tabWidth: 4, ignorePatterns: ["ignored.ts"] });',
  );
  writeFileSync(
    join(cwd, "types.ts"),
    'import plugin from "@vlkoss/oxc/plugin"; import lint from "@vlkoss/oxc/lint-config"; import fmt from "@vlkoss/oxc/formatter-config"; import react from "@vlkoss/oxc/react-config"; import { defineConfig } from "oxlint"; import { defineConfig as format } from "oxfmt"; defineConfig({ extends: [lint, react] }); format({ ...fmt, tabWidth: 4 }); plugin.rules["no-else"];',
  );
  const bin = (tool: string) => join(cwd, "node_modules", tool, "bin", tool);
  run({
    command: process.execPath,
    args: [
      join(cwd, "node_modules/typescript/bin/tsc"),
      "--noEmit",
      "--strict",
      "--module",
      "NodeNext",
      "--target",
      "ES2024",
      "types.ts",
    ],
    cwd,
  });
  run({
    command: process.execPath,
    args: [
      "--input-type=module",
      "-e",
      `
        import assert from "node:assert/strict";
        import plugin from "@vlkoss/oxc/plugin";
        assert.equal(plugin.meta.name, "vlk");
        assert.equal(typeof plugin.rules["no-comments"].create, "function");
        assert.throws(() => import.meta.resolve("@vlkoss/oxc/dist/index.js"), {
          code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
        });
        assert.throws(() => import.meta.resolve("effect"));
      `,
    ],
    cwd,
  });
  const lint = (code: string) => {
    writeFileSync(join(cwd, "fixture.ts"), code);
    const result = run({
      command: process.execPath,
      args: [bin("oxlint"), "--format", "json", "fixture.ts"],
      cwd,
      status: null,
    });
    return {
      ...result,
      diagnostics: JSON.parse(result.stdout).diagnostics as { code: string; message: string }[],
    };
  };
  assert.equal(lint("export const value = 1;").status, 0);
  for (const code of [
    "// oxlint-disable-next-line vlk/no-comments --   \n// Essential fact.\nexport const value = 1;",
    "/* oxlint-disable vlk/no-comments -- Broad exception. */\n// Essential fact.\nexport const value = 1;",
  ]) {
    const result = lint(code);
    assert.equal(result.status, 1);
    assert(
      result.diagnostics.some((diagnostic) => diagnostic.code === "vlk(justified-suppressions)"),
    );
  }
  assert.equal(
    lint(
      "// Why: the runtime compares two items.\nexport const order = [2, 1].sort((left, right) => left - right);",
    ).status,
    0,
  );
  assert(
    lint(
      "export function read(key: string, environment: string) { return key + environment; }",
    ).diagnostics.some((diagnostic) => diagnostic.code === "vlk(single-parameter-functions)"),
  );
  const blanket = lint("/* oxlint-disable -- Broad exception. */\nexport const value = 1;");
  assert.equal(blanket.status, 1);
  assert(
    blanket.diagnostics.some(
      (diagnostic) => diagnostic.code === "unicorn(no-abusive-eslint-disable)",
    ),
  );
  assert(
    lint(
      "// oxlint-disable-next-line vlk/no-comments -- Essential external fact.\nexport const value = 1;",
    ).diagnostics.some((diagnostic) => diagnostic.message.toLowerCase().includes("unused")),
  );
  const unformatted =
    "// Essential external fact.\nexport function read(input: number){if(input) return input;return 0}";
  lint(unformatted);
  run({ command: process.execPath, args: [bin("oxlint"), "--fix", "fixture.ts"], cwd, status: 1 });
  assert(readFileSync(join(cwd, "fixture.ts"), "utf8").startsWith("// Essential external fact."));
  run({ command: process.execPath, args: [bin("oxfmt"), "--check", "fixture.ts"], cwd, status: 1 });
  run({ command: process.execPath, args: [bin("oxfmt"), "fixture.ts"], cwd });
  assert(
    readFileSync(join(cwd, "fixture.ts"), "utf8").includes(
      "\n    if (input) {\n        return input;",
    ),
  );
  run({ command: process.execPath, args: [bin("oxfmt"), "--check", "fixture.ts"], cwd });
  await editor({ cwd, code: unformatted });
  const rootTurbo = JSON.parse(readFileSync(join(root, "turbo.json"), "utf8")) as {
    tasks: Record<string, object>;
  };
  writeFileSync(
    join(cwd, "turbo.json"),
    JSON.stringify({
      tasks: { "//#lint:fix": { cache: false }, "//#format": rootTurbo.tasks["//#format"] },
    }),
  );
  writeFileSync(join(cwd, "fixture.ts"), unformatted);
  const pipeline = run({ command: manager, args: ["run", "fix"], cwd, status: 1 });
  const combined = readFileSync(join(cwd, "fixture.ts"), "utf8");
  assert(combined.startsWith("// Essential external fact."));
  assert(
    combined.includes("\n    if (input) {\n        return input;"),
    pipeline.stdout + pipeline.stderr + combined,
  );
  writeFileSync(join(cwd, "ignored.ts"), unformatted);
  run({ command: process.execPath, args: [bin("oxfmt"), "ignored.ts"], cwd, status: 2 });
  assert.equal(readFileSync(join(cwd, "ignored.ts"), "utf8"), unformatted);
  writeFileSync(
    join(cwd, "oxlint.config.ts"),
    'import { defineConfig } from "oxlint"; import vlk from "@vlkoss/oxc/lint-config"; import react from "@vlkoss/oxc/react-config"; export default defineConfig({ extends: [vlk, react], rules: { "vlk/single-parameter-functions": "off" } });',
  );
  assert.equal(
    lint("export function compare(left: number, right: number) { return left - right; }").status,
    0,
  );
  writeFileSync(
    join(cwd, "view.tsx"),
    "export const View = () => [1].map((item) => <span>{item}</span>);",
  );
  const reactResult = run({
    command: process.execPath,
    args: [bin("oxlint"), "--format", "json", "view.tsx"],
    cwd,
    status: 1,
  });
  const reactDiagnostics = JSON.parse(reactResult.stdout).diagnostics as { code: string }[];
  assert(reactDiagnostics.some((diagnostic) => diagnostic.code === "react(jsx-key)"));
  checkPluginAliases({ cwd, lint });
}

function checkPluginAliases({
  cwd,
  lint,
}: {
  cwd: string;
  lint: (code: string) => { status: number | null; diagnostics: { code: string }[] };
}) {
  for (const entry of [
    '"@vlkoss/oxc/plugin"',
    '{ name: "vlk", specifier: "@vlkoss/oxc/plugin" }',
    '{ name: "custom", specifier: "@vlkoss/oxc/plugin" }',
  ]) {
    const namespace = entry.includes("custom") ? "custom" : "vlk";
    writeFileSync(
      join(cwd, "oxlint.config.ts"),
      'import { defineConfig } from "oxlint"; export default defineConfig({ jsPlugins: [' +
        entry +
        '], options: { reportUnusedDisableDirectives: "error" }, rules: { "' +
        namespace +
        '/no-comments": "error", "' +
        namespace +
        '/no-else": "error", "' +
        namespace +
        '/justified-suppressions": "error" } });',
    );
    assert.equal(
      lint(
        "// oxlint-disable-next-line " +
          namespace +
          "/no-comments -- Essential external fact.\n// Essential fact.\nexport const value = 1;",
      ).status,
      0,
    );
    const broad = lint(
      "/* oxlint-disable " +
        namespace +
        "/no-comments -- Broad exception. */\n// Essential fact.\nexport const value = 1;",
    );
    assert.equal(broad.status, 1);
    assert(
      broad.diagnostics.some(
        (diagnostic) => diagnostic.code === namespace + "(justified-suppressions)",
      ),
    );
    const broadElse = lint(
      "/* oxlint-disable " +
        namespace +
        "/no-else -- Broad exception. */\nexport function read(input: boolean) { if (input) { return 1; } else { return 0; } }",
    );
    assert.equal(broadElse.status, 1);
    assert(
      broadElse.diagnostics.some(
        (diagnostic) => diagnostic.code === namespace + "(justified-suppressions)",
      ),
    );
  }
}

async function editor({ cwd, code }: { cwd: string; code: string }) {
  const file = join(cwd, "fixture.ts");
  const uri = pathToFileURL(file).href;
  const servers: LanguageServer[] = [];
  try {
    const linter = await start("oxlint");
    open({ server: linter, text: code });
    writeFileSync(file, code);
    const diagnostics = await linter.waitForDiagnostics({ uri, version: 1 });
    const command = run({
      command: process.execPath,
      args: [join(cwd, "node_modules/oxlint/bin/oxlint"), "--format", "json", "fixture.ts"],
      cwd,
      status: 1,
    });
    const cli = JSON.parse(command.stdout).diagnostics as { code: string }[];
    assert.deepEqual(
      diagnostics.map((item) => item.code).sort(),
      cli.map((item) => item.code).sort(),
    );
    assert(diagnostics.some((item) => item.code === "vlk(no-comments)"));
    const actions = (await linter.request({
      method: "textDocument/codeAction",
      params: {
        textDocument: { uri },
        range: { start: { line: 0, character: 0 }, end: documentEnd(code) },
        context: { diagnostics: [], only: ["source.fixAll.oxc"] },
      },
    })) as { edit?: { changes: Record<string, TextEdit[]> } }[];
    const edits = actions.flatMap((action) => action.edit?.changes[uri] ?? []);
    assert(edits.length > 0);
    const fixed = applyTextEdits({ text: code, edits });
    run({
      command: process.execPath,
      args: [join(cwd, "node_modules/oxlint/bin/oxlint"), "--fix", "fixture.ts"],
      cwd,
      status: 1,
    });
    assert.equal(fixed, readFileSync(file, "utf8"));
    const formatter = await start("oxfmt");
    open({ server: formatter, text: fixed });
    const formatting = (await formatter.request({
      method: "textDocument/formatting",
      params: { textDocument: { uri }, options: { tabSize: 2, insertSpaces: true } },
    })) as TextEdit[];
    run({
      command: process.execPath,
      args: [join(cwd, "node_modules/oxfmt/bin/oxfmt"), "fixture.ts"],
      cwd,
    });
    assert.equal(applyTextEdits({ text: fixed, edits: formatting }), readFileSync(file, "utf8"));
    assert(readFileSync(file, "utf8").includes("\n    if (input) {"));
  } finally {
    const closed = await Promise.allSettled(servers.map((server) => server.close()));
    const failures = closed.filter((result) => result.status === "rejected");
    assert.equal(failures.length, 0);
  }

  async function start(tool: string) {
    const server = new LanguageServer({
      command: process.execPath,
      args: [join(cwd, "node_modules", tool, "bin", tool), "--lsp"],
      cwd,
    });
    servers.push(server);
    const workspaceUri = pathToFileURL(cwd).href;
    await server.request({
      method: "initialize",
      params: {
        processId: null,
        rootUri: workspaceUri,
        workspaceFolders: [{ uri: workspaceUri, name: "consumer" }],
        initializationOptions: [
          {
            workspaceUri,
            options: tool === "oxlint" ? { run: "onType", fixKind: "safe_fix" } : {},
          },
        ],
        capabilities: {
          textDocument: {
            codeAction: {
              codeActionLiteralSupport: { codeActionKind: { valueSet: ["source.fixAll.oxc"] } },
            },
          },
        },
      },
    });
    server.notify({ method: "initialized", params: {} });
    return server;
  }

  function open({ server, text }: { server: LanguageServer; text: string }) {
    server.notify({
      method: "textDocument/didOpen",
      params: { textDocument: { uri, text, languageId: "typescript", version: 1 } },
    });
  }
}

function run({
  command,
  args,
  cwd,
  status = 0,
}: {
  command: string;
  args: string[];
  cwd: string;
  status?: number | null;
}) {
  const result = spawnSync(command, args, { cwd, encoding: "utf8", timeout: 60_000 });
  if (result.error) {
    throw result.error;
  }
  if (status !== null) {
    assert.equal(
      result.status,
      status,
      command + " " + args.join(" ") + "\n" + result.stdout + result.stderr,
    );
  }
  return result;
}

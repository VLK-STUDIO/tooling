import { spawnSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { afterEach, expect, it } from "vitest";
import { applyTextEdits, documentEnd, LanguageServer, type TextEdit } from "./lsp-client.js";

const root = resolve(import.meta.dirname, "../../..");
const settings = JSON.parse(await readFile(join(root, ".vscode/settings.json"), "utf8")) as Record<
  string,
  unknown
>;
const servers: LanguageServer[] = [];
const folders: string[] = [];

afterEach(async () => {
  const cleanup = await Promise.allSettled([
    ...servers.splice(0).map((server) => server.close()),
    ...folders.splice(0).map((folder) => rm(folder, { recursive: true, force: true })),
  ]);
  const failures = cleanup
    .filter((result) => result.status === "rejected")
    .map((result) => result.reason);
  if (failures.length > 0) {
    throw new AggregateError(failures, "Editor fixture cleanup failed.");
  }
});

async function fixture(code: string) {
  const folder = await mkdtemp(join(tmpdir(), "vlk-editor-"));
  folders.push(folder);
  const file = join(folder, "fixture.ts");
  await writeFile(file, code);
  return { folder, file, uri: pathToFileURL(file).href };
}

function binary(tool: "oxlint" | "oxfmt") {
  return String(settings[`oxc.path.${tool}`]).replace("${workspaceFolder}", root);
}

async function startServer({ tool, folder }: { tool: "oxlint" | "oxfmt"; folder: string }) {
  const server = new LanguageServer({
    command: String(settings["oxc.path.node"] ?? "node"),
    args: [binary(tool), "--lsp"],
    cwd: root,
  });
  servers.push(server);
  const workspace = pathToFileURL(root).href;
  const temporary = pathToFileURL(folder).href;
  const options =
    tool === "oxlint"
      ? {
          run: settings["oxc.lint.run"],
          fixKind: settings["oxc.fixKind"],
          disableNestedConfig: settings["oxc.disableNestedConfig"],
        }
      : { "fmt.disableNestedConfig": settings["oxc.fmt.disableNestedConfig"] };
  const temporaryOptions =
    tool === "oxlint"
      ? { ...options, configPath: join(root, "oxlint.config.ts") }
      : { ...options, "fmt.configPath": join(root, "oxfmt.config.ts") };
  await server.request({
    method: "initialize",
    params: {
      processId: null,
      rootUri: workspace,
      workspaceFolders: [
        { uri: workspace, name: "vlk" },
        { uri: temporary, name: "fixture" },
      ],
      initializationOptions: [
        { workspaceUri: workspace, options },
        { workspaceUri: temporary, options: temporaryOptions },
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

function open({
  server,
  uri,
  text,
  languageId = "typescript",
}: {
  server: LanguageServer;
  uri: string;
  text: string;
  languageId?: string;
}) {
  server.notify({
    method: "textDocument/didOpen",
    params: { textDocument: { uri, text, languageId, version: 1 } },
  });
}

function cli({
  tool,
  file,
  fix = false,
}: {
  tool: "oxlint" | "oxfmt";
  file: string;
  fix?: boolean;
}) {
  return spawnSync(
    String(settings["oxc.path.node"] ?? "node"),
    [
      binary(tool),
      "--config",
      join(root, tool === "oxlint" ? "oxlint.config.ts" : "oxfmt.config.ts"),
      ...(fix ? ["--fix"] : []),
      ...(tool === "oxlint" ? ["--format", "json"] : []),
      file,
    ],
    { cwd: root, encoding: "utf8" },
  );
}

it("matches CLI custom diagnostics and safe-fix-then-format output through the editor language servers", async () => {
  const code =
    "// Explanation.\nexport function read(left: number, right: number) {if(left) return left;return right}";
  const sample = await fixture(code);
  const linter = await startServer({ tool: "oxlint", folder: sample.folder });
  open({ server: linter, uri: sample.uri, text: code });
  const diagnostics = await linter.waitForDiagnostics({ uri: sample.uri, version: 1 });
  const command = cli({ tool: "oxlint", file: sample.file });
  const output = JSON.parse(command.stdout) as { diagnostics: { code: string }[] };
  expect(diagnostics.map((item) => item.code).sort()).toEqual(
    output.diagnostics.map((item) => item.code).sort(),
  );
  expect(diagnostics.map((item) => item.code)).toContain("vlk(no-comments)");
  expect(diagnostics.map((item) => item.code)).toContain("vlk(single-parameter-functions)");
  const actions = (await linter.request({
    method: "textDocument/codeAction",
    params: {
      textDocument: { uri: sample.uri },
      range: { start: { line: 0, character: 0 }, end: documentEnd(code) },
      context: { diagnostics: [], only: ["source.fixAll.oxc"] },
    },
  })) as { kind: string; edit?: { changes: Record<string, TextEdit[]> } }[];
  const edits = actions.flatMap((action) => action.edit?.changes[sample.uri] ?? []);
  expect(edits.length).toBeGreaterThan(0);
  const fixed = applyTextEdits({ text: code, edits });
  expect(cli({ tool: "oxlint", file: sample.file, fix: true }).status).toBe(1);
  expect(fixed).toBe(await readFile(sample.file, "utf8"));
  const formatter = await startServer({ tool: "oxfmt", folder: sample.folder });
  open({ server: formatter, uri: sample.uri, text: fixed });
  const formatting = (await formatter.request({
    method: "textDocument/formatting",
    params: {
      textDocument: { uri: sample.uri },
      options: {
        tabSize: settings["editor.tabSize"],
        insertSpaces: settings["editor.insertSpaces"],
      },
    },
  })) as TextEdit[];
  expect(cli({ tool: "oxfmt", file: sample.file }).status).toBe(0);
  expect(applyTextEdits({ text: fixed, edits: formatting })).toBe(
    await readFile(sample.file, "utf8"),
  );
});

it("inherits unused-suppression errors from the shared root configuration in the editor", async () => {
  const code =
    "// oxlint-disable-next-line vlk/no-comments -- Records external semantics.\nexport const value = 1;";
  const sample = await fixture(code);
  const linter = await startServer({ tool: "oxlint", folder: sample.folder });
  open({ server: linter, uri: sample.uri, text: code });
  const diagnostics = await linter.waitForDiagnostics({ uri: sample.uri, version: 1 });
  expect(diagnostics.some((item) => item.message.toLowerCase().includes("unused"))).toBe(true);
  expect(diagnostics.every((item) => item.severity === 1)).toBe(true);
  expect(cli({ tool: "oxlint", file: sample.file }).status).toBe(1);
});

it("keeps ignored documentation unchanged when editor formatting is requested", async () => {
  const sample = await fixture("export const value = 1;");
  const formatter = await startServer({ tool: "oxfmt", folder: sample.folder });
  const uri = pathToFileURL(join(root, "docs/ignored.md")).href;
  open({ server: formatter, uri, text: "# Title\ntext   \n", languageId: "markdown" });
  expect(
    await formatter.request({
      method: "textDocument/formatting",
      params: { textDocument: { uri }, options: { tabSize: 2, insertSpaces: true } },
    }),
  ).toBeNull();
});

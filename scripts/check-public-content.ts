import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { lstatSync, readFileSync } from "node:fs";
import { isAbsolute, resolve } from "node:path";
import { localReferences } from "./markdown-links.ts";

const root = resolve(import.meta.dirname, "..");
const publicPackages = new Set(["@vlkoss/oxc"]);
const archive = process.argv[2];

if (archive) {
  const types = command(["tar", "-tvzf", archive]).trim().split("\n");
  assert(
    types.every((entry) => entry.startsWith("-")),
    "Only regular files can be distributed.",
  );
  const entries = command(["tar", "-tzf", archive]).trim().split("\n");
  for (const path of entries) {
    checkPath(path);
    checkText({ path, text: command(["tar", "-xOf", archive, path]) });
  }
  console.log("Packed public contents passed.");
}

if (!archive) {
  const deleted = new Set(command(["git", "ls-files", "--deleted", "-z"]).split("\0"));
  const paths = new Set(
    command(["git", "ls-files", "--cached", "--others", "--exclude-standard", "-z"])
      .split("\0")
      .filter((path) => {
        return Boolean(path) && !deleted.has(path);
      }),
  );
  for (const path of paths) {
    checkPath(path);
    const file = resolve(root, path);
    assert(!lstatSync(file).isSymbolicLink(), "Symlinks cannot be distributed: " + path);
    const text = readFileSync(file, "utf8");
    checkText({ path, text });
    if (path.endsWith(".md")) {
      localReferences({ file, root, text });
    }
  }
  console.log("Public repository contents passed for " + paths.size + " files.");
}

function checkPath(path: string) {
  assert(!isAbsolute(path) && !path.split("/").includes(".."), "Nonportable entry: " + path);
  assert(
    !/(?:^|\/)(?:\.env(?:\..*)?|[^/]+\.(?:pem|key|p12|pfx))$/i.test(path),
    "Credential file: " + path,
  );
}

function checkText({ path, text }: { path: string; text: string }) {
  assert(!/\/(?:Users|home)\/[\w.-]+\//.test(text), "Workstation path in " + path);
  assert(!/[A-Z]:[\\/]Users[\\/][\w.-]+[\\/]/i.test(text), "Workstation path in " + path);
  assert(!/-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----/.test(text), "Signing material in " + path);
  assert(!/\b(?:ghp_|sk_live_)[A-Za-z0-9]{20,}/.test(text), "Credential-like value in " + path);
  for (const match of text.matchAll(/@vlk[\w.-]*\/[\w.-]+/g)) {
    assert(
      publicPackages.has(match[0].replace(/\.+$/, "")),
      "Undeclared public package in " + path,
    );
  }
  for (const match of text.matchAll(/https?:\/\/[^\s"'<>\x60)]+/g)) {
    const url = new URL(match[0].replace(/[.,;]+$/, ""));
    assert(!url.username && !url.password, "URL credentials in " + path);
  }
}

function command(args: string[]) {
  const [binary, ...parameters] = args;
  assert(binary);
  const result = spawnSync(binary, parameters, { cwd: root, encoding: "utf8" });
  if (result.error) {
    throw result.error;
  }
  assert.equal(result.status, 0, result.stderr);
  return result.stdout;
}

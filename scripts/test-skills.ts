import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { validateSkill } from "./skill-contract.ts";

const root = resolve(import.meta.dirname, "..");
const collection = join(root, "skills");
const cli = join(root, "node_modules/skills/bin/cli.mjs");
const temporary = mkdtempSync(join(tmpdir(), "vlk-skills-"));

try {
  rejectBrokenSkills();
  const names = readdirSync(collection);
  const discovered = run(["add", root, "--list"]);
  for (const name of names) {
    const skill = join(collection, name);
    assert(discovered.includes(name));
    validateSkill({ directory: skill, name });
    run(["add", root, "--skill", name, "--agent", "claude-code", "codex", "--yes"]);
    const installed = join(temporary, ".agents/skills", name);
    compare({ source: skill, installed });
    validateSkill({ directory: installed, name });
    const claude = join(temporary, ".claude/skills", name);
    assert(lstatSync(installed).isDirectory());
    assert(lstatSync(claude).isSymbolicLink());
    assert.equal(realpathSync(claude), realpathSync(installed));
    validateSkill({ directory: claude, name });
  }
  console.log(
    "Skill metadata, anchors, resource reachability, broken variants, real CLI discovery and shared installations passed.",
  );
} finally {
  rmSync(temporary, { recursive: true, force: true });
}

function rejectBrokenSkills() {
  const directory = join(temporary, "probe");
  mkdirSync(directory);
  const entry = join(directory, "SKILL.md");
  const reference = join(directory, "reference.md");
  const header = '---\nname: probe\ndescription: "A valid probe."\n---\n# Title\n';
  const valid =
    header + "[Self](#title) [Repeat](reference.md#repeat-1) [Unicode](reference.md#caffè)";
  const verify = () => validateSkill({ directory });
  writeFileSync(entry, valid);
  writeFileSync(reference, "# Repeat\n# Repeat\n# Caffè\n");
  verify();
  writeFileSync(
    reference,
    "# Repeat\n# Repeat\n# Caffè\n```md\n# Hidden\n[Ignored](absent.md)\n```\n",
  );
  verify();
  writeFileSync(entry, header + "[Hidden](reference.md#hidden)");
  assert.throws(verify, /Missing anchor/);
  writeFileSync(entry, valid);
  writeFileSync(reference, "# Repeat\n");
  assert.throws(verify, /Missing anchor/);
  writeFileSync(reference, "# Repeat\n# Repeat\n# Caffè\n");
  writeFileSync(entry, header + "[Missing](missing.md)");
  assert.throws(verify, /ENOENT/);
  writeFileSync(entry, header + "[Outside](../outside.md)");
  assert.throws(verify, /escapes its distribution/);
  writeFileSync(entry, header + "[Absolute](C:/outside.md)");
  assert.throws(verify, /Absolute reference/);
  writeFileSync(entry, header + "[Local file](file:///outside.md)");
  assert.throws(verify, /Absolute reference/);
  writeFileSync(entry, valid);
  const orphan = join(directory, "orphan.md");
  writeFileSync(orphan, "# Unreachable");
  assert.throws(verify, /Unreachable skill resource/);
  rmSync(orphan);
  const linked = join(directory, "linked.md");
  symlinkSync(reference, linked);
  assert.throws(verify, /Symlink inside skill/);
  rmSync(linked);
  const license = join(directory, "LICENSE");
  writeFileSync(license, "Repository licensing owns this notice.");
  assert.throws(verify, /licensing belongs at repository level/);
  rmSync(license);
  writeFileSync(entry, valid.replace("name: probe", "name: wrong"));
  assert.throws(verify, /Invalid skill metadata/);
  writeFileSync(entry, valid.replace('"A valid probe."', "Invalid: plain YAML."));
  assert.throws(verify, /Invalid skill metadata/);
  writeFileSync(
    entry,
    valid.replace('"A valid probe."', JSON.stringify("A valid: quoted description.")),
  );
  verify();
  writeFileSync(entry, valid.replace('"A valid probe."', JSON.stringify("x".repeat(1025))));
  assert.throws(verify, /Invalid description/);
  writeFileSync(entry, valid.replace("---\n# Title", "extra: field\n---\n# Title"));
  assert.throws(verify, /Invalid skill metadata/);
}

function run(args: string[]) {
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd: temporary,
    encoding: "utf8",
    timeout: 60_000,
    env: { ...process.env, DISABLE_TELEMETRY: "1" },
  });
  if (result.error) {
    throw result.error;
  }
  assert.equal(result.status, 0, result.stdout + result.stderr);
  return result.stdout;
}

function compare({ source, installed }: { source: string; installed: string }) {
  for (const name of readdirSync(source)) {
    const path = join(source, name);
    const target = join(installed, name);
    if (statSync(path).isDirectory()) {
      compare({ source: path, installed: target });
      continue;
    }
    assert.equal(readFileSync(target, "utf8"), readFileSync(path, "utf8"));
  }
}

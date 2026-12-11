import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

interface Manifest {
  private?: boolean;
  engines: { node: string };
  scripts: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies: Record<string, string>;
  peerDependencies?: Record<string, string>;
}
interface Compiler {
  compilerOptions: Record<string, unknown>;
  files: string[];
}
interface Policy {
  root: Manifest;
  package: Manifest;
  compiler: Compiler;
  packageCompiler: Compiler;
  expectedFiles: string[];
}

function check(policy: Policy) {
  assert.equal(policy.root.private, true, "Workspace root must remain private.");
  for (const manifest of [policy.root, policy.package]) {
    for (const version of Object.values({
      ...manifest.dependencies,
      ...manifest.devDependencies,
      ...manifest.peerDependencies,
    })) {
      assert(
        /^\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(version) || version === "workspace:*",
        "Dependencies require exact versions: " + version,
      );
    }
  }
  const plugins = policy.package.dependencies?.["@oxlint/plugins"];
  assert.equal(plugins, policy.root.devDependencies.oxlint, "Oxc plugin/linter cohort drift.");
  for (const name of ["oxlint", "oxfmt"]) {
    assert.equal(
      policy.package.peerDependencies?.[name],
      policy.root.devDependencies[name],
      "Oxc peer drift: " + name,
    );
    assert.equal(
      policy.package.devDependencies[name],
      policy.root.devDependencies[name],
      "Oxc test-tool drift: " + name,
    );
  }
  assert.equal(policy.package.engines.node, policy.root.engines.node, "Node support drift.");
  for (const option of ["strict", "noUncheckedIndexedAccess", "exactOptionalPropertyTypes"]) {
    for (const compiler of [policy.compiler, policy.packageCompiler]) {
      assert.equal(compiler.compilerOptions[option], true, "Missing TypeScript policy: " + option);
    }
  }
  assert(
    policy.root.scripts.check?.split(/\s+/).includes("typecheck:root"),
    "Root scripts must be typechecked.",
  );
  const command = policy.root.scripts["typecheck:root"]?.split(/\s+/) ?? [];
  assert(
    command.includes("tsc") && command.includes("--noEmit"),
    "Root typecheck must compile without emitting.",
  );
  for (const file of policy.expectedFiles) {
    assert(
      policy.compiler.files.some((included) => included.replace(/^\.\//, "") === file),
      "Root compiler missed " + file,
    );
  }
}

const root = resolve(import.meta.dirname, "..");
const read = (name: string) => JSON.parse(readFileSync(resolve(root, name), "utf8"));
const configured = (cwd: string): Compiler => {
  const result = spawnSync(
    process.execPath,
    [resolve(root, "node_modules/typescript/bin/tsc"), "--showConfig"],
    { cwd, encoding: "utf8" },
  );
  if (result.error) {
    throw result.error;
  }
  assert.equal(result.status, 0, result.stdout + result.stderr);
  return JSON.parse(result.stdout);
};
const policy: Policy = {
  root: read("package.json"),
  package: read("packages/oxc/package.json"),
  compiler: configured(root),
  packageCompiler: configured(resolve(root, "packages/oxc")),
  expectedFiles: [
    ...readdirSync(resolve(root, "scripts"))
      .filter((name) => name.endsWith(".ts"))
      .map((name) => "scripts/" + name),
    ...readdirSync(root).filter((name) => name.endsWith(".config.ts")),
  ],
};
check(policy);
for (const mutate of [
  (value: Policy) => {
    value.root.private = false;
  },
  (value: Policy) => {
    value.root.devDependencies.oxlint = "0.0.0";
  },
  (value: Policy) => {
    value.root.devDependencies.typescript = "^7.0.2";
  },
  (value: Policy) => {
    value.compiler.compilerOptions.strict = false;
  },
  (value: Policy) => {
    value.root.scripts.check = "turbo run lint";
  },
  (value: Policy) => {
    value.packageCompiler.compilerOptions.strict = false;
  },
  (value: Policy) => {
    value.compiler.files = [];
  },
]) {
  const broken = structuredClone(policy);
  mutate(broken);
  assert.throws(() => check(broken), assert.AssertionError);
}
console.log(
  "Pinned toolchain, Oxc cohort, strict TypeScript and root compilation policy passed; seven broken variants rejected.",
);

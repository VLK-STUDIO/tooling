import type { OxlintConfig } from "oxlint";

const config: OxlintConfig = {
  plugins: ["typescript", "import", "unicorn"],
  jsPlugins: [{ name: "vlk", specifier: "@vlkoss/oxc/plugin" }],
  categories: { correctness: "error" },
  options: { reportUnusedDisableDirectives: "error" },
  rules: {
    "typescript/no-explicit-any": "error",
    curly: ["error", "all"],
    "max-lines": ["error", { max: 700, skipBlankLines: false, skipComments: false }],
    "import/first": "error",
    "unicorn/no-abusive-eslint-disable": "error",
    "vlk/no-else": "error",
    "vlk/no-comments": "error",
    "vlk/justified-suppressions": "error",
    "vlk/single-parameter-functions": "error",
    "vlk/single-parameter-signatures": "error",
  },
};

export default config;

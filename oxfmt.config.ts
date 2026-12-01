import { defineConfig } from "oxfmt";
import vlk from "@vlkoss/oxc/formatter-config";

export default defineConfig({
  ...vlk,
  ignorePatterns: ["**/dist/**", "pnpm-lock.yaml", "docs/ignored.md"],
});

import { defineConfig } from "oxlint";
import vlk from "@vlkoss/oxc/lint-config";

export default defineConfig({
  extends: [vlk],
  ignorePatterns: ["**/dist/**"],
});

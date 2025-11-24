import baseConfig from "@repo/eslint-config/base";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    ignores: ["dist", "node_modules"],
  },
  ...baseConfig,
]);

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  globalIgnores([
    "studio/**",
    ".open-next/**",
    ".wrangler/**",
    ".sanity/**",
    "dist/**",
    "coverage/**",
    "cloudflare-env.d.ts",
  ]),
]);

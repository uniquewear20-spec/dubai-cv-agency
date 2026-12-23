import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Static files served as they are: vendored minified libraries (GSAP, pdf.js worker) and the
    // standalone sample portfolio sites. They are not part of the app's TypeScript source.
    "public/**",
    // Ophrys is an Astro site with its own packages and its own checks (npm run check in sites/ophrys).
    "sites/**",
  ]),
]);

export default eslintConfig;

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // React-Compiler style rules from eslint-plugin-react-hooks 7: the prototype reads localStorage in
      // effects and builds CV template helpers inline. Both work, so they stay visible as warnings to clean up later.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/static-components": "warn",
      "react-hooks/purity": "warn",
      // Avatars/logos are pre-sized WebP files in /public and user photos are data URLs.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettierConfig from "eslint-config-prettier";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import unusedImports from "eslint-plugin-unused-imports";

// Formatting is Prettier's job: it runs before ESLint in lint-staged and via `pnpm format:check`.
// The Next presets already ignore .next/, out/, build/ and next-env.d.ts.
export default defineConfig([
  ...nextVitals,
  ...nextTs,

  {
    plugins: {
      "unused-imports": unusedImports,
      "simple-import-sort": simpleImportSort,
    },

    rules: {
      // unused-imports takes over from the TypeScript rule. With both on, every unused
      // variable is reported twice, and the TypeScript one ignores the "_" prefix below.
      "@typescript-eslint/no-unused-vars": "off",
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "error",
        {
          vars: "all",
          args: "after-used",
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],

      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",

      "no-console": "error",
      eqeqeq: ["error", "always"],
    },
  },

  // Type-aware checks for promises: a forgotten `await` or an async function passed where a
  // plain callback is expected fails silently at runtime.
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/await-thenable": "error",
      // JSX handlers such as react-hook-form's `onSubmit={handleSubmit(fn)}` may return promises.
      "@typescript-eslint/no-misused-promises": [
        "error",
        { checksVoidReturn: { attributes: false } },
      ],
    },
  },

  // Server code may log errors: they end up in Vercel's runtime logs, not in a visitor's console.
  {
    files: ["src/app/api/**"],
    rules: { "no-console": ["error", { allow: ["error"] }] },
  },

  // Turns off rules that conflict with Prettier. Keep it after the rule blocks above.
  prettierConfig,

  // These rules call SourceCode methods that ESLint 10 removed, so they crash the whole run
  // (eslint-plugin-react 7.37.5, eslint-plugin-import 2.32.0). Prettier and simple-import-sort
  // cover them anyway. Keep them off until the plugins ship ESLint 10 support.
  {
    rules: {
      "react/jsx-equals-spacing": "off",
      "react/jsx-tag-spacing": "off",
      "react/jsx-curly-spacing": "off",
      "react/jsx-one-expression-per-line": "off",
      "import/order": "off",
    },
  },
]);

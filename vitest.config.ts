import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/tests/setup.ts"],
    globals: true,
    // E2E specs under src/tests/e2e are Playwright — run them with
    // `playwright test`, not vitest. Pass when there are no unit tests yet.
    exclude: ["**/node_modules/**", "**/dist/**", "**/.next/**", "src/tests/e2e/**"],
    passWithNoTests: true,
    // next-intl's ESM build imports "next/navigation" without an extension,
    // which Node cannot resolve (next has no exports map). Let Vite bundle it
    // so tests that import components using @/i18n/navigation load.
    server: { deps: { inline: ["next-intl"] } },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});

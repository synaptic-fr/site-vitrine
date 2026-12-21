import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    passWithNoTests: true,
    environment: "node",
    include: ["**/*.test.{ts,tsx,mjs}"],
    exclude: ["node_modules", ".next", "video"],
  },
  resolve: { alias: { "@": new URL(".", import.meta.url).pathname } },
});

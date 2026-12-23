import { defineConfig } from "vitest/config";

// Отделно от vite.config.ts: тестовете не минават през приставката на React Router.
export default defineConfig({
  test: { environment: "jsdom", include: ["app/**/*.test.{ts,tsx}"] },
});

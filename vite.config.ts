import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const base = process.env["BASE"] || "/";

export default defineConfig({
  base,
  test: {
    include: ["test/**/*.test.ts"],
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    tsconfigPaths: true,
  },
});

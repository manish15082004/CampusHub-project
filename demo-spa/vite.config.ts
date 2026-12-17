// Builds the demo as ONE self-contained HTML file (dist-demo/index.html) that opens by double-click, with no server.
// Uses a plain client-side router with hash URLs; server-only pieces are replaced by small stubs.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { fileURLToPath } from "node:url";

const here = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  root: here("."),
  base: "./",
  plugins: [
    tanstackRouter({ target: "react", routesDirectory: here("../src/routes"), generatedRouteTree: here("./routeTree.gen.ts"), autoCodeSplitting: false }),
    react(),
    tailwindcss(),
    viteSingleFile(),
  ],
  resolve: {
    alias: [
      { find: /^@\/lib\/flyer-ai\.server$/, replacement: here("./stubs/empty.ts") },
      { find: /^\.\/flyer-ai\.server$/, replacement: here("./stubs/empty.ts") },
      { find: /^\.\.\/styles\.css\?url$/, replacement: here("./stubs/empty-url.ts") },
      { find: /^@tanstack\/react-start\/server$/, replacement: here("./stubs/react-start.ts") },
      { find: /^@tanstack\/react-start$/, replacement: here("./stubs/react-start.ts") },
      { find: /^@\//, replacement: here("../src") + "/" },
    ],
    dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-query"],
  },
  define: {
    "import.meta.env.VITE_DEMO_MODE": JSON.stringify("true"),
    "import.meta.env.VITE_SUPABASE_URL": JSON.stringify("http://demo.invalid"),
    "import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY": JSON.stringify("demo-not-a-key"),
    "process.env.SUPABASE_URL": "undefined",
    "process.env.SUPABASE_PUBLISHABLE_KEY": "undefined",
    "process.env.LOVABLE_API_KEY": "undefined",
  },
  build: { outDir: here("../dist-demo"), emptyOutDir: true, assetsInlineLimit: 100_000_000, cssCodeSplit: false, chunkSizeWarningLimit: 5000 },
});

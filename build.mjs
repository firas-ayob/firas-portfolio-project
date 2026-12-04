// Builds src/ into a single file: portfolio.html (open it in any browser).
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { build } from "esbuild";

const root = fileURLToPath(new URL(".", import.meta.url));
const entry = path.join(root, "src", "app.jsx");
const bundle = path.join(root, ".out.js");

execSync("npx tailwindcss -c tailwind.config.js -i src/input.css -o .out.css --minify", { stdio: "inherit" });
await build({
  absWorkingDir: root,
  entryPoints: ["src/app.jsx"],
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2019",
  jsx: "transform",
  alias: {
    react: "./src/shim-react.js",
    "react-dom/client": "./src/shim-react-dom.js",
  },
  define: { "process.env.NODE_ENV": '"production"' },
  loader: { ".jpg": "dataurl", ".jpeg": "dataurl", ".png": "dataurl", ".webp": "dataurl", ".svg": "dataurl" },
  outfile: bundle,
});
const css = readFileSync(".out.css", "utf8");
const js = readFileSync(".out.js", "utf8");
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Firas Ayob Portfolio</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<style>${css}</style></head><body>
<div id="root"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script>${js}</script>
</body></html>`;
writeFileSync("portfolio.html", html);
console.log("\nDone: portfolio.html (" + Math.round(html.length / 1024) + " KB)");

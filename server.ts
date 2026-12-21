import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const prodBundle = path.join(__dirname, "dist", "server.cjs");

const isRunningWithTsx = process.execArgv.some((arg) => arg.includes("tsx"));

if (isRunningWithTsx) {
  // Running with tsx (npm run dev) -> run server.core.ts with Vite dev middleware
  await import("./server.core.ts");
} else {
  // Running with raw node (npm start in production / Cloud Run) -> execute self-contained bundle
  if (!fs.existsSync(prodBundle)) {
    console.log("[LuminaX Server] dist/server.cjs not found; compiling with esbuild...");
    execSync(
      "npx esbuild server.core.ts --bundle --platform=node --format=cjs --packages=external --sourcemap --outfile=dist/server.cjs",
      {
        stdio: "inherit",
        cwd: __dirname,
      }
    );
  }
  await import(prodBundle);
}

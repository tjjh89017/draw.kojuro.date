import { cpSync, existsSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const src = fileURLToPath(
  new URL("../node_modules/@excalidraw/excalidraw/dist/prod/fonts", import.meta.url),
);
const dest = fileURLToPath(new URL("../public/fonts", import.meta.url));

if (!existsSync(src)) {
  console.error(`Excalidraw fonts not found: ${src}. Run "npm ci" first.`);
  process.exit(1);
}

rmSync(dest, { recursive: true, force: true });
cpSync(src, dest, { recursive: true });
console.log(`Copied Excalidraw fonts to ${dest}`);

import { cpSync, copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
mkdirSync(dist, { recursive: true });
copyFileSync(join(root, "src/theme.css"), join(dist, "theme.css"));
copyFileSync(join(root, "src/utilities.css"), join(dist, "utilities.css"));
cpSync(join(root, "src/fonts"), join(dist, "fonts"), { recursive: true });
console.log("copied theme.css + utilities.css + fonts/ → dist/");

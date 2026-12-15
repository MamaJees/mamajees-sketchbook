import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(join(root, "dist"), { recursive: true });
copyFileSync(join(root, "src/theme.css"), join(root, "dist/theme.css"));
copyFileSync(join(root, "src/utilities.css"), join(root, "dist/utilities.css"));
console.log("copied theme.css + utilities.css → dist/");

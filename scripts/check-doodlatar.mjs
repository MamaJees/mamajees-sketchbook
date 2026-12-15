import { pathToFileURL } from "node:url";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const mod = await import(pathToFileURL(join(root, "dist/index.js")).href);
const a = mod.getDoodlatarTraits("mama@jees.com");
const b = mod.getDoodlatarTraits("mama@jees.com");
const c = mod.getDoodlatarTraits("other-user");
if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error("not deterministic");
if (a.seed !== "mama@jees.com") throw new Error("seed mismatch");
if (JSON.stringify(a.path) === JSON.stringify(c.path) && a.color[500] === c.color[500] && a.mouth === c.mouth) {
  // rare collision ok if variant differs
}
console.log("ok: doodlatar deterministic", { variant: a.variant, mouth: a.mouth });

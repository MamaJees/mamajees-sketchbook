/** Smoke-check @mamajees/doodlatar (kept script name for BC). */
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const pkgJson = require.resolve("@mamajees/doodlatar/package.json");
const mod = await import(pathToFileURL(join(dirname(pkgJson), "dist/index.js")).href);
const a = mod.getDoodlatarTraits("mama@jees.com");
const b = mod.getDoodlatarTraits("mama@jees.com");
if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error("not deterministic");
console.log("ok: @mamajees/doodlatar via sketchbook", { critter: a.critter, mouth: a.mouth });

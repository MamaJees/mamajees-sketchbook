/** Minimal self-check: random transition picks only paper modes. */
const PAPER = ["polaroid", "calendar", "washi"];

function pickTransition(mode) {
  if (mode === "random") {
    return PAPER[Math.floor(Math.random() * PAPER.length)];
  }
  return mode;
}

for (const mode of PAPER) {
  if (pickTransition(mode) !== mode) {
    console.error("fixed mode drifted:", mode);
    process.exit(1);
  }
}

const seen = new Set();
for (let i = 0; i < 40; i++) {
  const t = pickTransition("random");
  if (!PAPER.includes(t)) {
    console.error("random produced invalid:", t);
    process.exit(1);
  }
  seen.add(t);
}
if (seen.size < 2) {
  console.error("random looks stuck:", [...seen]);
  process.exit(1);
}

console.log("ok: carousel transition pick");

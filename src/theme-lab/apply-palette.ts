import type { SketchTokenMap } from "./presets";
import { TOKEN_KEYS } from "./presets";

const VAR_MAP: Record<keyof SketchTokenMap, string> = {
  paper: "--color-paper",
  paperDeep: "--color-paper-deep",
  card: "--color-card",
  ink: "--color-ink",
  graphite: "--color-graphite",
  pen: "--color-pen",
  accent: "--color-accent",
  coral: "--color-coral",
  peach: "--color-peach",
  sky: "--color-sky",
};

const SKETCH_MAP: Record<keyof SketchTokenMap, string> = {
  paper: "--sketch-paper",
  paperDeep: "--sketch-paper-deep",
  card: "--sketch-card",
  ink: "--sketch-ink",
  graphite: "--sketch-graphite",
  pen: "--sketch-pen",
  accent: "--sketch-accent",
  coral: "--sketch-coral",
  peach: "--sketch-peach",
  sky: "--sketch-sky",
};

/** Write token map onto `:root` / `.dark` via inline styles on `documentElement`. */
export function applySketchPalette(map: SketchTokenMap) {
  const root = document.documentElement;
  for (const key of TOKEN_KEYS) {
    const value = map[key];
    root.style.setProperty(VAR_MAP[key], value);
    root.style.setProperty(SKETCH_MAP[key], value);
  }
  root.style.setProperty("--color-aqua", map.sky);
  root.style.setProperty("--sketch-aqua", map.sky);
  root.style.setProperty("--sketch-line", map.ink);
}

/** Remove runtime palette overrides (back to theme.css). */
export function clearSketchPalette() {
  const root = document.documentElement;
  for (const key of TOKEN_KEYS) {
    root.style.removeProperty(VAR_MAP[key]);
    root.style.removeProperty(SKETCH_MAP[key]);
  }
  root.style.removeProperty("--color-aqua");
  root.style.removeProperty("--sketch-aqua");
  root.style.removeProperty("--sketch-line");
}

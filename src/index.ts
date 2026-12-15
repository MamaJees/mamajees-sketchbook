export { RoughFilters } from "./rough-filters";
export { cn } from "./lib/cn";
export {
  Steam,
  Spoon as SpoonDoodle,
  Chilli,
  Swoosh,
  Loop,
  Squiggle,
  Sparkle,
  Cart,
  WashiTape,
  SketchScene,
} from "./doodles";
export * from "./icons";
export * from "./components";
export {
  useSketchTheme,
  sketchThemeScript,
  type SketchTheme,
} from "./theme/use-sketch-theme";
export {
  SketchAnimateProvider,
  useSketchAnimate,
  sketchAnimateClass,
} from "./theme/sketch-animate";

export * from "./gaze";
export * from "./theme-lab";

/** Doodlatar lives in `@mamajees/doodlatar` — re-exported for convenience. */
export {
  Doodlatar,
  DoodleBlobAvatar,
  DoodlatarRoughFilters,
  getDoodlatarTraits,
  getDoodleBlobTraits,
  seedForCritter,
  COLORS,
  getColorHash,
  hashCode,
  type DoodlatarProps,
  type DoodlatarTraits,
  type DoodleBlobTraits,
  type BlobVariant,
  type Critter,
  type ColorShade,
} from "@mamajees/doodlatar";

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
/** Hand food doodles + doodlize — Lucide set lives at `@mamajees/sketchbook/icons` only. */
export * from "./icons";
export * from "./components";
/** Explicit so UI `Badge` / `ProductCard` win over any Lucide name clash in consumers' type graphs. */
export {
  Badge,
  Tag,
  type BadgeProps,
  ProductCard,
  type ProductCardProps,
  Button,
  type ButtonProps,
  Card,
  type CardProps,
} from "./components";
export {
  useSketchTheme,
  sketchThemeScript,
  type SketchTheme,
} from "./theme/use-sketch-theme";
export {
  SketchAnimateProvider,
  useSketchAnimate,
} from "./theme/sketch-animate";
export { sketchAnimateClass } from "./theme/sketch-animate-class";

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

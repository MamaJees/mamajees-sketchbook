/**
 * Pure class helper — safe to import from presentational modules without
 * pulling `createContext` (see sketch-animate.tsx for the provider).
 */
export function sketchAnimateClass(animate?: boolean) {
  if (animate === true) return "sketch-animate";
  if (animate === false) return "sketch-static";
  return undefined;
}

import { createContext, useContext, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/cn";

const SketchAnimateContext = createContext(false);

export type SketchAnimateProviderProps = {
  /** When true, descendant sketch borders / doodles boil. Default false — opt in. */
  animate?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLDivElement>, "children">;

/** Scope for ink-line boil. Opt in with `animate` (default off). */
export function SketchAnimateProvider({
  animate = false,
  className,
  children,
  ...props
}: SketchAnimateProviderProps) {
  return (
    <SketchAnimateContext.Provider value={animate}>
      <div
        className={cn(animate ? "sketch-animate-scope" : "sketch-static-scope", className)}
        data-sketch-animate={animate ? "true" : "false"}
        {...props}
      >
        {children}
      </div>
    </SketchAnimateContext.Provider>
  );
}

/** Resolved alive flag: explicit override wins, else nearest provider (default off). */
export function useSketchAnimate(override?: boolean) {
  const scope = useContext(SketchAnimateContext);
  return override ?? scope;
}

/**
 * Class for a single control.
 * `true` → force boil · `false` → force static · `undefined` → inherit scope.
 */
export function sketchAnimateClass(animate?: boolean) {
  if (animate === true) return "sketch-animate";
  if (animate === false) return "sketch-static";
  return undefined;
}

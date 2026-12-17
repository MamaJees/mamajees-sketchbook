import type { AnchorHTMLAttributes } from "react";
import { cn } from "../lib/cn";
import { sketchAnimateClass } from "../theme/sketch-animate-class";

export type ScribbleLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Crawl the accent underline. Inherit `SketchAnimateProvider` when omitted. */
  animate?: boolean;
};

export function ScribbleLink({ className, animate, ...props }: ScribbleLinkProps) {
  return (
    <a
      className={cn("scribble-link font-body sketch-focus", sketchAnimateClass(animate), className)}
      {...props}
    />
  );
}

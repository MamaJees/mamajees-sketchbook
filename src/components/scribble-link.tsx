import type { AnchorHTMLAttributes } from "react";
import { cn } from "../lib/cn";

export type ScribbleLinkProps = AnchorHTMLAttributes<HTMLAnchorElement>;

export function ScribbleLink({ className, ...props }: ScribbleLinkProps) {
  return <a className={cn("scribble-link font-body sketch-focus", className)} {...props} />;
}

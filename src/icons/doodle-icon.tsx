import type { LucideIcon, LucideProps } from "lucide-react";
import { forwardRef, type ComponentType, type RefAttributes } from "react";
import { cn } from "../lib/cn";

export type DoodleIconProps = LucideProps;

/** Wrap a Lucide icon with sketchbook stroke + rough filter defaults. */
export function doodlize(Icon: LucideIcon): ComponentType<DoodleIconProps & RefAttributes<SVGSVGElement>> {
  const DoodleIcon = forwardRef<SVGSVGElement, DoodleIconProps>(
    ({ className, strokeWidth = 2.25, absoluteStrokeWidth = false, style, ...props }, ref) => (
      <Icon
        ref={ref}
        strokeWidth={strokeWidth}
        absoluteStrokeWidth={absoluteStrokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("doodle-icon", className)}
        style={{ filter: "url(#rough)", ...style }}
        {...props}
      />
    ),
  );
  DoodleIcon.displayName = `Doodle(${Icon.displayName || Icon.name || "Icon"})`;
  return DoodleIcon;
}

import { ScrollArea as R } from "radix-ui";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";
import { cn } from "../lib/cn";

/** Doodle Radix scrollbar — uneven ink thumb (needs `<RoughFilters />`). */
export const SketchScrollbar = forwardRef<
  ElementRef<typeof R.Scrollbar>,
  ComponentPropsWithoutRef<typeof R.Scrollbar>
>(({ className, orientation = "vertical", ...props }, ref) => (
  <R.Scrollbar
    ref={ref}
    orientation={orientation}
    className={cn("sketch-scrollbar", className)}
    {...props}
  >
    <R.Thumb className="sketch-scroll-thumb" />
  </R.Scrollbar>
));
SketchScrollbar.displayName = "SketchScrollbar";

/** @deprecated Prefer `SketchScrollbar` */
export const ScrollBar = SketchScrollbar;

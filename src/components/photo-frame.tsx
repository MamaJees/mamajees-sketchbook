import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";

export type PhotoFrameProps = HTMLAttributes<HTMLDivElement> & {
  tape?: "coral" | "sky";
  children: ReactNode;
};

export function PhotoFrame({ className, tape = "coral", children, ...props }: PhotoFrameProps) {
  return (
    <div className={cn("sketch-tilt relative inline-block bg-card p-3", className)} {...props}>
      <div
        className={cn(
          "absolute -top-2 left-1/2 h-4 w-16 -translate-x-1/2 rotate-[-2deg] opacity-90",
          tape === "coral" ? "bg-coral/40" : "bg-sky",
        )}
        aria-hidden
      />
      <div className="sketch overflow-hidden">{children}</div>
    </div>
  );
}

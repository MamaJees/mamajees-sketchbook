import type { InputHTMLAttributes } from "react";
import { cn } from "../lib/cn";

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "sketch-input sketch-focus font-body w-full bg-card px-4 py-3 text-ink placeholder:text-graphite",
        className,
      )}
      {...props}
    />
  );
}

import type { ReactNode, SVGProps } from "react";
import { cn } from "../lib/cn";

type Props = SVGProps<SVGSVGElement> & { className?: string };

function Doodle({ className, children, ...rest }: Props & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("h-10 w-10 text-coral", className)}
      style={{ filter: "url(#rough)", ...rest.style }}
      {...rest}
    >
      {children}
    </svg>
  );
}

export function Steam(props: Props) {
  return (
    <Doodle {...props}>
      <path d="M20 48c0-10 4-14 4-22M32 50c0-12 5-16 5-28M44 48c0-10 3-14 3-22" />
    </Doodle>
  );
}

export function Spoon(props: Props) {
  return (
    <Doodle {...props}>
      <ellipse cx="22" cy="20" rx="10" ry="12" />
      <path d="M28 28 L48 52" />
    </Doodle>
  );
}

export function Chilli(props: Props) {
  return (
    <Doodle {...props}>
      <path d="M36 12c-2 6 2 10 0 14-6 14-18 22-22 20 8-2 16-12 18-22 1-4-2-8 4-12z" />
      <path d="M36 12c4-2 8 0 10 4" />
    </Doodle>
  );
}

export function Swoosh(props: Props) {
  return (
    <Doodle {...props}>
      <path d="M8 40c12-18 28-22 48-10" />
    </Doodle>
  );
}

export function Loop(props: Props) {
  return (
    <Doodle {...props}>
      <path d="M20 32c0-10 8-16 16-16s14 8 12 18c-2 10-12 14-20 10-6-3-8-10-4-14 3-3 8-2 10 1" />
    </Doodle>
  );
}

export function Squiggle({ className, ...rest }: Props) {
  return (
    <svg
      viewBox="0 0 120 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("h-6 w-28 text-coral", className)}
      style={{ filter: "url(#rough)", ...rest.style }}
      {...rest}
    >
      <path d="M4 14c10-10 18 8 28 0s18-10 28 0 18 8 28 0 18-10 24 2" />
    </svg>
  );
}

export function Sparkle(props: Props) {
  return (
    <Doodle {...props}>
      <path d="M32 10c2 8 6 12 14 14-8 2-12 6-14 14-2-8-6-12-14-14 8-2 12-6 14-14z" />
    </Doodle>
  );
}

export function Cart(props: Props) {
  return (
    <Doodle {...props}>
      <path d="M10 16h8l6 28h24l6-18H22" />
      <circle cx="28" cy="52" r="3" />
      <circle cx="46" cy="52" r="3" />
    </Doodle>
  );
}

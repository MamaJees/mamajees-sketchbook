import { useSyncExternalStore } from "react";
import { cn } from "../lib/cn";
import { getDoodlatarTraits } from "./traits";

type Size = "small" | "base" | "large";

export type DoodlatarProps = {
  /** Stable identity seed (login name, email, user id). */
  seed: string;
  /** @deprecated Prefer `seed` — kept for login-port compatibility. */
  loginName?: string;
  name?: string | null;
  size?: Size;
  className?: string;
  /** Show tiny initials badge (default true). */
  badge?: boolean;
  /** Force theme; otherwise reads `.dark` on documentElement. */
  theme?: "light" | "dark";
  boil?: boolean;
};

const SIZE_PX: Record<Size, number> = {
  small: 32,
  base: 40,
  large: 88,
};

function initials(name: string | null | undefined, seed: string) {
  if (name) {
    const split = name.trim().split(/\s+/);
    return (split[0].charAt(0) + (split[1] ? split[1].charAt(0) : "")).toUpperCase();
  }
  const base = seed.split("@")[0] || seed;
  return base.charAt(0).toUpperCase();
}

function subscribeDark(cb: () => void) {
  const el = document.documentElement;
  const mo = new MutationObserver(cb);
  mo.observe(el, { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
}

function getDarkSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerDarkSnapshot() {
  return false;
}

function useIsDark(forced?: "light" | "dark") {
  const observed = useSyncExternalStore(subscribeDark, getDarkSnapshot, getServerDarkSnapshot);
  if (forced) return forced === "dark";
  return observed;
}

function eyeYFor(critter: string) {
  if (critter === "cat") return 30;
  if (critter === "bird") return 28;
  if (critter === "chilli") return 32;
  return 28;
}

/** Seeded sketchbook critter — blob, cat, bean, bird, chilli. */
export function Doodlatar({
  seed,
  loginName,
  name,
  size = "base",
  className = "",
  badge = true,
  theme,
  boil = true,
}: DoodlatarProps) {
  const identity = seed || loginName || "anonymous";
  const traits = getDoodlatarTraits(identity);
  const dark = useIsDark(theme);
  const fill = dark ? traits.color[700] : traits.color[300];
  const stroke = dark ? traits.color[200] : traits.color[900];
  const px = SIZE_PX[size];
  const eyeY = eyeYFor(traits.critter);
  const leftX = 32 - traits.eyeGap / 2;
  const rightX = 32 + traits.eyeGap / 2;
  const blush = dark ? "#c4784a66" : "#a65d3355";
  const eyeRx = traits.critter === "bird" ? 3.2 : traits.critter === "cat" ? 3.6 : 4.2;
  const eyeRy = traits.critter === "cat" ? 4.8 : 4.4;

  return (
    <div
      className={cn(
        "doodlatar pointer-events-none relative inline-flex flex-shrink-0 items-center justify-center",
        boil && "doodlatar-boil",
        className,
      )}
      style={{ width: px, height: px }}
      title={`${traits.critter} · ${traits.mouth}`}
      aria-hidden
    >
      <svg viewBox="0 0 64 64" width={px} height={px} className="overflow-visible">
        <path
          d={traits.path}
          fill={fill}
          stroke={stroke}
          strokeWidth={2.25}
          strokeLinejoin="round"
          className="doodlatar-body"
        />

        {traits.critter === "cat" && (
          <>
            <path d="M18 18 L22 10 L26 18 Z" fill={blush} stroke="none" />
            <path d="M38 18 L42 10 L46 18 Z" fill={blush} stroke="none" />
          </>
        )}

        {traits.critter === "bird" && (
          <path
            d="M44 30c6 0 12 2 14 6-4 2-10 2-14 0z"
            fill={fill}
            stroke={stroke}
            strokeWidth={1.75}
            strokeLinejoin="round"
          />
        )}

        {traits.critter === "chilli" && traits.accessory === "leaf" && (
          <path
            d="M38 10c6-4 12-2 14 4-6 2-10 0-14-4z"
            fill="none"
            stroke={stroke}
            strokeWidth={1.75}
            strokeLinecap="round"
          />
        )}

        {traits.accessory === "bow" && (
          <path
            d="M26 12c-4-4 0-8 4-4 4-4 8 0 4 4 4 4 0 8-4 4-4 4-8 0-4-4z"
            fill={blush}
            stroke={stroke}
            strokeWidth={1.25}
          />
        )}

        {traits.accessory === "hat" && (
          <g fill={fill} stroke={stroke} strokeWidth={1.75} strokeLinejoin="round">
            <ellipse cx="32" cy="14" rx="14" ry="3" />
            <path d="M24 14c2-10 16-10 18 0" />
          </g>
        )}

        {traits.cheek && traits.critter !== "chilli" && (
          <>
            <circle cx={leftX - 4} cy={eyeY + 8} r={2.2} fill={blush} />
            <circle cx={rightX + 4} cy={eyeY + 8} r={2.2} fill={blush} />
          </>
        )}

        <g>
          <ellipse
            cx={leftX}
            cy={eyeY}
            rx={eyeRx}
            ry={eyeRy}
            fill="#fbfaf7"
            stroke={stroke}
            strokeWidth={1.5}
          />
          <ellipse
            cx={rightX}
            cy={eyeY}
            rx={eyeRx}
            ry={eyeRy}
            fill="#fbfaf7"
            stroke={stroke}
            strokeWidth={1.5}
          />
          <circle cx={leftX} cy={eyeY + 0.4} r={traits.pupilSize} fill={stroke} />
          <circle cx={rightX} cy={eyeY + 0.4} r={traits.pupilSize} fill={stroke} />
        </g>

        {traits.whiskers && (
          <g fill="none" stroke={stroke} strokeWidth={1.25} strokeLinecap="round" opacity={0.85}>
            <path d="M10 34h12M8 38h12" />
            <path d="M42 34h12M44 38h12" />
          </g>
        )}

        {traits.mouth === "smile" && (
          <path
            d={`M26 ${eyeY + 10}c2.5 4 9.5 4 12 0`}
            fill="none"
            stroke={stroke}
            strokeWidth={1.75}
            strokeLinecap="round"
          />
        )}
        {traits.mouth === "flat" && (
          <path
            d={`M27 ${eyeY + 11}h10`}
            fill="none"
            stroke={stroke}
            strokeWidth={1.75}
            strokeLinecap="round"
          />
        )}
        {traits.mouth === "o" && (
          <ellipse
            cx={32}
            cy={eyeY + 11}
            rx={3}
            ry={2.4}
            fill="none"
            stroke={stroke}
            strokeWidth={1.75}
          />
        )}
        {traits.mouth === "mew" && (
          <path
            d={`M28 ${eyeY + 10}c2 3 6 3 8 0M32 ${eyeY + 10}v4`}
            fill="none"
            stroke={stroke}
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {traits.mouth === "beak" && (
          <path
            d={`M30 ${eyeY + 8} L36 ${eyeY + 12} L30 ${eyeY + 16} Z`}
            fill={stroke}
            stroke={stroke}
            strokeWidth={1}
            strokeLinejoin="round"
          />
        )}

        {traits.critter === "cat" && (
          <path
            d={`M30 ${eyeY + 6}c1 1.5 3 1.5 4 0`}
            fill="none"
            stroke={stroke}
            strokeWidth={1.25}
            strokeLinecap="round"
            opacity={0.7}
          />
        )}
      </svg>
      {badge && size !== "large" && (
        <span
          className="font-hand absolute right-0 bottom-0 flex h-4 min-w-4 translate-x-[10%] translate-y-[10%] items-center justify-center rounded-[4px_2px_5px_2px] px-0.5 text-[9px] leading-none font-bold uppercase"
          style={{ background: stroke, color: fill }}
        >
          {initials(name, identity).slice(0, 2)}
        </span>
      )}
    </div>
  );
}

/** @deprecated Use Doodlatar */
export const DoodleBlobAvatar = Doodlatar;

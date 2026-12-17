"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { cn } from "../lib/cn";
import { sketchAnimateClass } from "../theme/sketch-animate-class";

export type FocusLensProps = {
  src: string;
  alt: string;
  /** Magnification factor. Default 2.2 */
  zoom?: number;
  /** Lens diameter in px. Default 128 */
  diameter?: number;
  className?: string;
  /** Boil the doodle glass rim. Inherit provider when omitted. */
  animate?: boolean;
  disabled?: boolean;
};

/** CSS magnifier with boiling doodle glass — no WebGL. */
export function FocusLens({
  src,
  alt,
  zoom = 2.2,
  diameter = 128,
  className,
  animate,
  disabled = false,
}: FocusLensProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const liveId = useId();
  const [active, setActive] = useState(false);
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 });
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const setFromClient = useCallback((clientX: number, clientY: number) => {
    const el = rootRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return;
    setPos({
      x: Math.min(1, Math.max(0, (clientX - r.left) / r.width)),
      y: Math.min(1, Math.max(0, (clientY - r.top) / r.height)),
    });
  }, []);

  const onPointerMove = (e: ReactPointerEvent) => {
    if (disabled || !active) return;
    setFromClient(e.clientX, e.clientY);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (disabled) return;
    const step = e.shiftKey ? 0.08 : 0.03;
    if (e.key === "Escape") {
      setActive(false);
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActive((v) => !v);
      return;
    }
    if (!active) return;
    let { x, y } = pos;
    if (e.key === "ArrowLeft") x -= step;
    else if (e.key === "ArrowRight") x += step;
    else if (e.key === "ArrowUp") y -= step;
    else if (e.key === "ArrowDown") y += step;
    else return;
    e.preventDefault();
    setPos({
      x: Math.min(1, Math.max(0, x)),
      y: Math.min(1, Math.max(0, y)),
    });
  };

  useEffect(() => {
    if (!active) return;
    const onUp = () => setActive(false);
    window.addEventListener("blur", onUp);
    return () => window.removeEventListener("blur", onUp);
  }, [active]);

  const lensStyle: CSSProperties = {
    width: diameter,
    height: diameter,
    left: `calc(${pos.x * 100}% - ${diameter / 2}px)`,
    top: `calc(${pos.y * 100}% - ${diameter / 2}px)`,
    backgroundImage: `url(${src})`,
    backgroundRepeat: "no-repeat",
    backgroundSize: `${zoom * 100}%`,
    backgroundPosition: `${pos.x * 100}% ${pos.y * 100}%`,
  };

  return (
    <div
      ref={rootRef}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-pressed={active}
      aria-describedby={liveId}
      aria-label={
        active
          ? "Focus lens active. Arrow keys move. Escape or Enter exits."
          : "Activate focus lens. Enter or Space to open, then move pointer or arrows."
      }
      className={cn(
        "sketch-focus-lens relative isolate overflow-hidden outline-none",
        "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
        disabled && "pointer-events-none opacity-60",
        className,
      )}
      onPointerDown={(e) => {
        if (disabled) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        setActive(true);
        setFromClient(e.clientX, e.clientY);
      }}
      onPointerMove={onPointerMove}
      onPointerUp={() => setActive(false)}
      onPointerCancel={() => setActive(false)}
      onKeyDown={onKeyDown}
    >
      <img src={src} alt={alt} className="block h-full w-full object-cover" draggable={false} />
      <span id={liveId} className="sr-only">
        {active
          ? `Lens at ${Math.round(pos.x * 100)} percent across, ${Math.round(pos.y * 100)} percent down.`
          : "Lens off."}
      </span>
      {active ? (
        <div
          className={cn(
            "sketch-focus-lens-glass pointer-events-none absolute z-10",
            !reduced && sketchAnimateClass(animate ?? true),
          )}
          style={lensStyle}
          aria-hidden
        >
          <MagnifierRim />
        </div>
      ) : null}
    </div>
  );
}

function MagnifierRim() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="sketch-rough pointer-events-none absolute inset-0 h-full w-full text-ink"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="28" cy="28" r="18" />
      <path d="M40 40 L56 56" />
      <path d="M18 22 Q28 16 38 22" opacity="0.45" />
    </svg>
  );
}

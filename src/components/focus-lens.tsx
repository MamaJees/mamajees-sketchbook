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

export type FocusLensActivation = "hover" | "press";

export type FocusLensProps = {
  src: string;
  alt: string;
  /** Magnification factor. Default 2.2 */
  zoom?: number;
  /** Glass circle diameter in px. Default 168 */
  diameter?: number;
  /**
   * When the lens appears.
   * - `hover` (default): while pointer is over the photo
   * - `press`: while pointer button is held
   */
  activation?: FocusLensActivation;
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
  diameter = 168,
  activation = "hover",
  className,
  animate,
  disabled = false,
}: FocusLensProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const liveId = useId();
  const [pinned, setPinned] = useState(false);
  const [pointerOn, setPointerOn] = useState(false);
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 });
  const [reduced, setReduced] = useState(false);

  const active = !disabled && (pinned || pointerOn);
  // viewBox 0–100: glass circle cx=38 cy=38 r=34 → glass box 4–72 (68 units)
  const glassFrac = 0.68;
  const chrome = diameter / glassFrac;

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
    if (disabled) return;
    if (activation === "hover") {
      setPointerOn(true);
      setFromClient(e.clientX, e.clientY);
      return;
    }
    if (!pointerOn && !pinned) return;
    setFromClient(e.clientX, e.clientY);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (disabled) return;
    const step = e.shiftKey ? 0.08 : 0.03;
    if (e.key === "Escape") {
      setPinned(false);
      setPointerOn(false);
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setPinned((v) => !v);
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
    const onBlur = () => {
      setPinned(false);
      setPointerOn(false);
    };
    window.addEventListener("blur", onBlur);
    return () => window.removeEventListener("blur", onBlur);
  }, [active]);

  // Chrome origin = glass center (diameter/2 into the glass box at 4% offset)
  const glassOffset = chrome * ((38 - 34) / 100); // 4% of chrome
  const chromeStyle: CSSProperties = {
    width: chrome,
    height: chrome,
    left: `calc(${pos.x * 100}% - ${glassOffset + diameter / 2}px)`,
    top: `calc(${pos.y * 100}% - ${glassOffset + diameter / 2}px)`,
  };

  const zoomStyle: CSSProperties = {
    width: diameter,
    height: diameter,
    left: glassOffset,
    top: glassOffset,
    backgroundImage: `url(${src})`,
    backgroundRepeat: "no-repeat",
    backgroundSize: `${zoom * 100}%`,
    // Sample under the glass center (cursor), not the chrome origin
    backgroundPosition: `${pos.x * 100}% ${pos.y * 100}%`,
  };

  const hoverHandlers =
    activation === "hover"
      ? {
          onPointerEnter: (e: ReactPointerEvent) => {
            if (disabled) return;
            setPointerOn(true);
            setFromClient(e.clientX, e.clientY);
          },
          onPointerLeave: () => {
            if (!pinned) setPointerOn(false);
          },
        }
      : {};

  const pressHandlers =
    activation === "press"
      ? {
          onPointerDown: (e: ReactPointerEvent) => {
            if (disabled) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            setPointerOn(true);
            setFromClient(e.clientX, e.clientY);
          },
          onPointerUp: () => {
            if (!pinned) setPointerOn(false);
          },
          onPointerCancel: () => {
            if (!pinned) setPointerOn(false);
          },
        }
      : {};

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
          : activation === "hover"
            ? "Focus lens. Move pointer over the photo, or Enter to pin."
            : "Focus lens. Hold pointer, or Enter to pin."
      }
      className={cn(
        "sketch-focus-lens relative isolate overflow-hidden outline-none",
        "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
        disabled && "pointer-events-none opacity-60",
        className,
      )}
      onPointerMove={onPointerMove}
      onKeyDown={onKeyDown}
      {...hoverHandlers}
      {...pressHandlers}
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
            "sketch-focus-lens-chrome pointer-events-none absolute z-10",
            !reduced && sketchAnimateClass(animate ?? true),
          )}
          style={chromeStyle}
          aria-hidden
        >
          <div className="sketch-focus-lens-zoom absolute" style={zoomStyle} />
          <MagnifierRim />
        </div>
      ) : null}
    </div>
  );
}

/** Circle sits on the zoom disc; handle sticks out past the glass. */
function MagnifierRim() {
  return (
    <svg
      viewBox="0 0 100 100"
      className="sketch-rough pointer-events-none absolute inset-0 h-full w-full text-ink"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="38" cy="38" r="34" />
      <path d="M62 62 L90 90" strokeWidth="5" />
      <path d="M62 62 L90 90" strokeWidth="2.2" opacity="0.35" />
      <path d="M18 28 Q38 16 58 28" opacity="0.4" strokeWidth="2" />
    </svg>
  );
}

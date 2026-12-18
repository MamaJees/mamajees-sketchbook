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

export type FocusLensActivation = "hover" | "press" | "auto";

export type FocusLensProps = {
  src: string;
  alt: string;
  /** Magnification factor relative to the displayed photo. Default 2.5 */
  zoom?: number;
  /** Glass circle diameter in px. Default 168 */
  diameter?: number;
  /**
   * When the lens appears.
   * - `auto` (default): hover on fine pointers, press on touch
   * - `hover`: while pointer is over the photo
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
  zoom = 2.5,
  diameter = 168,
  activation = "auto",
  className,
  animate,
  disabled = false,
}: FocusLensProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const liveId = useId();
  const clipId = useId().replace(/:/g, "");
  const [pinned, setPinned] = useState(false);
  const [pointerOn, setPointerOn] = useState(false);
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 });
  const [reduced, setReduced] = useState(false);
  const [mode, setMode] = useState<"hover" | "press">("hover");
  const [box, setBox] = useState({ w: 0, h: 0 });

  const active = !disabled && (pinned || pointerOn);
  // viewBox 0–100: glass circle cx=38 cy=38 r=34 → glass box 4–72 (68 units)
  const glassFrac = 0.68;
  const chrome = diameter / glassFrac;
  const glassOffset = chrome * 0.04;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (activation === "hover" || activation === "press") {
      setMode(activation);
      return;
    }
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const apply = () => setMode(mq.matches ? "hover" : "press");
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [activation]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setBox({ w: r.width, h: r.height });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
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
    if (mode === "hover") {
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

  const chromeStyle: CSSProperties = {
    width: chrome,
    height: chrome,
    left: `calc(${pos.x * 100}% - ${glassOffset + diameter / 2}px)`,
    top: `calc(${pos.y * 100}% - ${glassOffset + diameter / 2}px)`,
  };

  // Pixel-sized clone of the displayed photo (defeats preflight max-width:100% on img).
  const zoomImgStyle: CSSProperties | undefined =
    box.w > 0 && box.h > 0
      ? {
          position: "absolute",
          width: box.w * zoom,
          height: box.h * zoom,
          maxWidth: "none",
          maxHeight: "none",
          left: diameter / 2 - pos.x * box.w * zoom,
          top: diameter / 2 - pos.y * box.h * zoom,
          objectFit: "cover",
        }
      : undefined;

  const hoverHandlers =
    mode === "hover"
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
    mode === "press"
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
          : mode === "hover"
            ? "Focus lens. Move pointer over the photo, or Enter to pin."
            : "Focus lens. Hold pointer, or Enter to pin."
      }
      className={cn(
        // `relative` for absolute chrome/img; callers may pass `absolute inset-0` to fill a stage.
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
      {/*
        Base photo: keep in normal flow (h/w 100%) so the root gets a box.
        Absolute-only children collapse the root to 0×0 (empty stage, tiny corner bleed).
      */}
      <img
        src={src}
        alt={alt}
        className="block h-full w-full object-cover"
        draggable={false}
      />
      <span id={liveId} className="sr-only">
        {active
          ? `Lens at ${Math.round(pos.x * 100)} percent across, ${Math.round(pos.y * 100)} percent down.`
          : "Lens off."}
      </span>
      {active && zoomImgStyle ? (
        <div className="sketch-focus-lens-chrome pointer-events-none absolute z-10" style={chromeStyle} aria-hidden>
          <div
            className="sketch-focus-lens-zoom absolute overflow-hidden rounded-full"
            style={{
              width: diameter,
              height: diameter,
              left: glassOffset,
              top: glassOffset,
            }}
          >
            {/* ponytail: pixel box + max-width:none — Tailwind preflight clamps img to lens and looks zoomed-out */}
            <img
              src={src}
              alt=""
              className="sketch-focus-lens-zoom-img"
              style={zoomImgStyle}
              draggable={false}
            />
          </div>
          <MagnifierRim clipId={clipId} animate={animate} reduced={reduced} />
        </div>
      ) : null}
    </div>
  );
}

/** Circle on the zoom disc; handle drawn only outside the glass. */
function MagnifierRim({
  clipId,
  animate,
  reduced,
}: {
  clipId: string;
  animate?: boolean;
  reduced: boolean;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn(
        "sketch-rough pointer-events-none absolute inset-0 h-full w-full text-ink",
        !reduced && sketchAnimateClass(animate ?? true),
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      aria-hidden
    >
      <defs>
        <clipPath id={clipId} clipRule="evenodd">
          <path d="M0 0H100V100H0Z M38 38m-34 0a34 34 0 1 0 68 0a34 34 0 1 0-68 0" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <path d="M66 66 L94 94" strokeWidth="5.5" />
        <path d="M66 66 L94 94" strokeWidth="2.4" opacity="0.35" />
      </g>
      <circle cx="38" cy="38" r="34" />
      <path d="M18 28 Q38 16 58 28" opacity="0.4" strokeWidth="2" />
    </svg>
  );
}

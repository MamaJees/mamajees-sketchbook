"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
} from "react";
import { cn } from "../lib/cn";
import { WashiTape } from "../doodles";
import { sketchAnimateClass } from "../theme/sketch-animate-class";
import { Button } from "./button";
import { FocusLens } from "./focus-lens";

export type PhotoCarouselTransition =
  | "polaroid"
  | "calendar"
  | "washi"
  | "random";

export type PhotoCarouselImage = {
  src: string;
  alt: string;
};

export type PhotoCarouselProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  images: PhotoCarouselImage[];
  /** Default `polaroid`. `random` picks polaroid|calendar|washi per navigation. */
  transition?: PhotoCarouselTransition;
  /** Enable focus lens on the active slide. Default true. */
  lens?: boolean;
  /**
   * Auto-advance interval in ms. Omit / `0` / negative = off.
   * Pauses while pointer/finger is over the carousel (or reduced-motion).
   */
  autoScrollMs?: number;
  /** Boil sketch borders / glass. Inherit provider when omitted. */
  animate?: boolean;
};

const PAPER_TRANSITIONS = ["polaroid", "calendar", "washi"] as const;

function pickTransition(
  mode: PhotoCarouselTransition,
): (typeof PAPER_TRANSITIONS)[number] {
  if (mode === "random") {
    return PAPER_TRANSITIONS[Math.floor(Math.random() * PAPER_TRANSITIONS.length)]!;
  }
  return mode;
}

export function PhotoCarousel({
  images,
  transition = "polaroid",
  lens = true,
  autoScrollMs,
  animate,
  className,
  onPointerEnter,
  onPointerLeave,
  ...props
}: PhotoCarouselProps) {
  const labelId = useId();
  const statusId = useId();
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [fx, setFx] = useState<(typeof PAPER_TRANSITIONS)[number]>(() =>
    pickTransition(transition === "random" ? "polaroid" : transition),
  );
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (transition !== "random") setFx(transition);
  }, [transition]);

  useEffect(
    () => () => {
      if (leaveTimer.current) clearTimeout(leaveTimer.current);
    },
    [],
  );

  const count = images.length;
  const safeIndex = count === 0 ? 0 : ((index % count) + count) % count;
  const active = images[safeIndex];

  const go = useCallback(
    (next: number) => {
      if (count <= 1) return;
      const target = ((next % count) + count) % count;
      if (target === safeIndex) return;
      const chosen = pickTransition(transition);
      setFx(chosen);
      if (leaveTimer.current) {
        clearTimeout(leaveTimer.current);
        leaveTimer.current = null;
      }
      if (reduced) {
        setIndex(target);
        setLeaving(null);
        return;
      }
      setLeaving(safeIndex);
      setIndex(target);
      leaveTimer.current = setTimeout(() => {
        setLeaving(null);
        leaveTimer.current = null;
      }, chosen === "washi" ? 420 : 320);
    },
    [count, reduced, safeIndex, transition],
  );

  const intervalMs =
    typeof autoScrollMs === "number" && autoScrollMs > 0 ? autoScrollMs : 0;

  useEffect(() => {
    if (intervalMs <= 0 || count <= 1 || paused || reduced) return;
    const id = window.setInterval(() => {
      go(safeIndex + 1);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs, count, paused, reduced, go, safeIndex]);

  const thumbs = useMemo(() => images, [images]);

  if (!active) {
    return (
      <div
        className={cn(
          "sketch-card font-display flex aspect-[4/3] items-center justify-center opacity-50",
          className,
        )}
        {...props}
      >
        MamaJees
      </div>
    );
  }

  const showNav = count > 1;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={labelId}
      className={cn("sketch-photo-carousel relative w-full", className)}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        if (intervalMs > 0) setPaused(true);
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        if (intervalMs > 0) setPaused(false);
      }}
      {...props}
    >
      <p id={labelId} className="sr-only">
        Product photos
      </p>
      <div
        id={statusId}
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      >
        Image {safeIndex + 1} of {count}
        {transition === "random" ? `, ${fx} transition` : ""}
      </div>

      <div
        className={cn(
          "sketch-tilt relative overflow-visible bg-card p-2",
          sketchAnimateClass(animate),
        )}
      >
        {fx === "washi" || transition === "washi" ? (
          <WashiTape
            className={cn(
              "absolute -top-2 left-8 z-20 -rotate-6 transition-transform duration-150 ease-out",
              leaving !== null && fx === "washi" && "sketch-carousel-tape-lift",
            )}
          />
        ) : (
          <WashiTape className="absolute -top-2 left-8 z-20 -rotate-6" />
        )}

        <div
          className="sketch relative aspect-[4/3] overflow-hidden bg-paper-deep"
          tabIndex={showNav ? 0 : undefined}
          onKeyDown={(e) => {
            if (!showNav) return;
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              go(safeIndex - 1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              go(safeIndex + 1);
            }
          }}
        >
          {images.map((img, i) => {
            const isLeaving = leaving === i;
            const isIncoming = i === safeIndex;
            if (!isLeaving && !isIncoming) return null;
            return (
              <div
                key={`${img.src}-${i}`}
                className={cn(
                  // absolute inset-0 — not h-full: % height collapses when the
                  // FocusLens root sizes to its img intrinsic box (tiny corner).
                  "absolute inset-0",
                  isIncoming && "z-[1]",
                  isLeaving && "z-[2]",
                  isLeaving && !reduced && `sketch-carousel-exit-${fx}`,
                  isIncoming &&
                    leaving !== null &&
                    !reduced &&
                    `sketch-carousel-enter-${fx}`,
                  reduced && isLeaving && "opacity-0",
                )}
                aria-hidden={!isIncoming}
              >
                {lens && isIncoming && leaving === null ? (
                  // Wrapper owns absolute fill so FocusLens can stay `relative` for the lens chrome.
                  <div className="absolute inset-0">
                    <FocusLens
                      src={img.src}
                      alt={img.alt}
                      animate={animate}
                      activation="auto"
                      className="h-full w-full"
                    />
                  </div>
                ) : (
                  <img
                    src={img.src}
                    alt={isIncoming ? img.alt : ""}
                    className="absolute inset-0 h-full w-full object-cover"
                    draggable={false}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {showNav ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              className="min-h-11 px-4 text-base"
              animate={animate}
              aria-controls={statusId}
              aria-label="Previous image"
              onClick={() => go(safeIndex - 1)}
            >
              Prev
            </Button>
            <Button
              type="button"
              variant="outline"
              className="min-h-11 px-4 text-base"
              animate={animate}
              aria-controls={statusId}
              aria-label="Next image"
              onClick={() => go(safeIndex + 1)}
            >
              Next
            </Button>
          </div>
          <div
            role="tablist"
            aria-label="Choose image"
            className="flex max-w-full gap-2 overflow-x-auto"
          >
            {thumbs.map((img, i) => (
              <button
                key={`thumb-${img.src}-${i}`}
                type="button"
                role="tab"
                aria-selected={i === safeIndex}
                aria-label={`Show image ${i + 1}`}
                className={cn(
                  "sketch-btn sketch-focus relative h-14 w-14 shrink-0 overflow-hidden bg-card p-0.5",
                  i === safeIndex && "ring-2 ring-accent ring-offset-2 ring-offset-paper",
                  sketchAnimateClass(animate),
                )}
                onClick={() => go(i)}
              >
                <img
                  src={img.src}
                  alt=""
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

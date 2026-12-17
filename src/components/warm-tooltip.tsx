"use client";

import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ElementRef,
  type ReactNode,
} from "react";
import { Tooltip as R } from "radix-ui";
import { cn } from "../lib/cn";

type WarmTooltipContextValue = {
  delayDuration: number;
  onOpenChange: (open: boolean) => void;
};

const WarmTooltipContext = createContext<WarmTooltipContextValue | null>(null);

export type WarmTooltipProviderProps = {
  children: ReactNode;
  /** Delay before the first tip in a cool group. Default 400. */
  coolDelay?: number;
  /** Instant while the group stays warm. Default 0. */
  warmDelay?: number;
  /** How long the group stays warm after close. Default 1500. */
  warmMs?: number;
  skipDelayDuration?: number;
};

/** Shared warm clock — first open waits; siblings open instantly while warm. */
export function WarmTooltipProvider({
  children,
  coolDelay = 400,
  warmDelay = 0,
  warmMs = 1500,
  skipDelayDuration = 0,
}: WarmTooltipProviderProps) {
  const [delayDuration, setDelayDuration] = useState(coolDelay);
  const coolTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const coolDelayRef = useRef(coolDelay);
  coolDelayRef.current = coolDelay;

  const onOpenChange = useCallback(
    (open: boolean) => {
      if (coolTimer.current) {
        clearTimeout(coolTimer.current);
        coolTimer.current = null;
      }
      if (open) {
        setDelayDuration(warmDelay);
        return;
      }
      coolTimer.current = setTimeout(() => {
        setDelayDuration(coolDelayRef.current);
        coolTimer.current = null;
      }, warmMs);
    },
    [warmDelay, warmMs],
  );

  const value = useMemo(
    () => ({ delayDuration, onOpenChange }),
    [delayDuration, onOpenChange],
  );

  return (
    <WarmTooltipContext.Provider value={value}>
      <R.Provider delayDuration={delayDuration} skipDelayDuration={skipDelayDuration}>
        {children}
      </R.Provider>
    </WarmTooltipContext.Provider>
  );
}

function useWarm() {
  const ctx = useContext(WarmTooltipContext);
  if (!ctx) {
    throw new Error("WarmTooltip must be used within WarmTooltipProvider");
  }
  return ctx;
}

export function WarmTooltip({
  children,
  onOpenChange,
  ...props
}: ComponentPropsWithoutRef<typeof R.Root>) {
  const warm = useWarm();
  return (
    <R.Root
      delayDuration={warm.delayDuration}
      {...props}
      onOpenChange={(open) => {
        warm.onOpenChange(open);
        onOpenChange?.(open);
      }}
    >
      {children}
    </R.Root>
  );
}

export const WarmTooltipTrigger = R.Trigger;

export const WarmTooltipContent = forwardRef<
  ElementRef<typeof R.Content>,
  ComponentPropsWithoutRef<typeof R.Content>
>(({ className, sideOffset = 8, ...props }, ref) => (
  <R.Portal>
    <R.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "sketch sketch-warm-tooltip z-50 max-w-xs rotate-[-1deg] bg-peach px-3 py-2 font-body text-sm text-ink",
        className,
      )}
      {...props}
    />
  </R.Portal>
));
WarmTooltipContent.displayName = "WarmTooltipContent";

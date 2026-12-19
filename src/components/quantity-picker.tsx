"use client";

import { Minus, Plus } from "lucide-react";
import {
  forwardRef,
  useId,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
} from "react";
import { doodlize } from "../icons/doodle-icon";
import { clampQuantity } from "../lib/clamp-quantity";
import { cn } from "../lib/cn";
import { sketchAnimateClass } from "../theme/sketch-animate-class";
import { Button } from "./button";

const DoodleMinus = doodlize(Minus);
const DoodlePlus = doodlize(Plus);

export type QuantityPickerProps = Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> & {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  name?: string;
  /** Accessible name for the group. Defaults to "Quantity". */
  label?: string;
  onValueChange?: (value: number) => void;
  /** Boil sketch borders. Inherit `SketchAnimateProvider` when omitted. */
  animate?: boolean;
};

export const QuantityPicker = forwardRef<HTMLDivElement, QuantityPickerProps>(
  (
    {
      className,
      value,
      defaultValue,
      min = 1,
      max = 99, // shortcut: default ceiling 99; pass max for catalog/cart caps
      step = 1,
      disabled = false,
      id,
      name,
      label = "Quantity",
      onValueChange,
      animate,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const lo = Math.min(min, max);
    const hi = Math.max(min, max);
    const s = step > 0 ? step : 1;
    const isControlled = value !== undefined;
    const [uncontrolled, setUncontrolled] = useState(() =>
      clampQuantity(defaultValue ?? lo, lo, hi, s),
    );
    const [draft, setDraft] = useState<string | null>(null);
    const current = clampQuantity(isControlled ? value : uncontrolled, lo, hi, s);
    const atMin = current <= lo;
    const atMax = current >= hi;

    const commit = (next: number) => {
      const clamped = clampQuantity(next, lo, hi, s);
      if (!isControlled) setUncontrolled(clamped);
      if (clamped !== current) onValueChange?.(clamped);
      setDraft(null);
    };

    const bump = (dir: -1 | 1) => {
      if (disabled) return;
      commit(current + dir * s);
    };

    const onGroupKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (e.defaultPrevented || disabled) return;
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowUp" || e.key === "ArrowRight") {
        e.preventDefault();
        bump(1);
      } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
        e.preventDefault();
        bump(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        commit(lo);
      } else if (e.key === "End") {
        e.preventDefault();
        commit(hi);
      }
    };

    return (
      <div
        ref={ref}
        role="group"
        aria-label={props["aria-labelledby"] ? undefined : label}
        className={cn("sketch-qty inline-flex h-11 items-center gap-2", className)}
        onKeyDown={onGroupKeyDown}
        {...props}
      >
        <Button
          type="button"
          variant="primary"
          animate={animate}
          disabled={disabled || atMin}
          aria-label="Decrease quantity"
          className="min-h-11 min-w-11 !px-0 !py-0 disabled:opacity-45"
          onClick={() => bump(-1)}
        >
          <DoodleMinus aria-hidden className="size-5" />
        </Button>
        {/* Native field: Input defaults (w-full / px-4) fight qty layout; clsx does not merge Tailwind. */}
        <input
          id={inputId}
          name={name}
          type="number"
          inputMode="numeric"
          autoComplete="off"
          disabled={disabled}
          min={lo}
          max={hi}
          step={s}
          value={draft ?? String(current)}
          aria-label={label}
          className={cn(
            "sketch-input sketch-focus font-display h-11 w-14 min-h-11 bg-card px-1 text-center text-lg font-bold tabular-nums text-ink [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
            sketchAnimateClass(animate),
          )}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={(e) => commit(Number(e.currentTarget.value))}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commit(Number(e.currentTarget.value));
            }
          }}
        />
        <Button
          type="button"
          variant="primary"
          animate={animate}
          disabled={disabled || atMax}
          aria-label="Increase quantity"
          className="min-h-11 min-w-11 !px-0 !py-0 disabled:opacity-45"
          onClick={() => bump(1)}
        >
          <DoodlePlus aria-hidden className="size-5" />
        </Button>
      </div>
    );
  },
);
QuantityPicker.displayName = "QuantityPicker";

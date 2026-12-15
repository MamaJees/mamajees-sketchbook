import { unstable_PasswordToggleField as R } from "radix-ui";
import { cn } from "../lib/cn";
import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ElementRef,
  type ReactNode,
} from "react";

type RootProps = ComponentPropsWithoutRef<typeof R.Root> & {
  className?: string;
  children?: ReactNode;
};

/** Relative wrapper so the toggle can center against the input. */
export function PasswordToggleField({ className, children, ...props }: RootProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <R.Root {...props}>{children}</R.Root>
    </div>
  );
}

function dispatchReveal(el: HTMLElement, revealed: boolean) {
  el.dataset.revealed = revealed ? "true" : "false";
  el.dispatchEvent(
    new CustomEvent("doodle-reveal", {
      bubbles: true,
      detail: { revealed },
    }),
  );
}

export const PasswordToggleFieldInput = forwardRef<
  ElementRef<typeof R.Input>,
  ComponentPropsWithoutRef<typeof R.Input>
>(({ className, ...props }, ref) => {
  const localRef = useRef<HTMLInputElement | null>(null);

  const setRefs = useCallback(
    (node: HTMLInputElement | null) => {
      localRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
      if (node) {
        node.dataset.revealable = "true";
        // Sync initial type
        dispatchReveal(node, node.type !== "password");
      }
    },
    [ref],
  );

  useEffect(() => {
    const el = localRef.current;
    if (!el) return;
    const mo = new MutationObserver(() => {
      dispatchReveal(el, el.type !== "password");
    });
    mo.observe(el, { attributes: true, attributeFilter: ["type"] });
    return () => mo.disconnect();
  }, []);

  return (
    <R.Input
      ref={setRefs}
      className={cn(
        "sketch-input sketch-focus font-body w-full bg-card px-4 py-3 pr-14 text-base",
        className,
      )}
      data-revealable="true"
      {...props}
    />
  );
});
PasswordToggleFieldInput.displayName = "PasswordToggleFieldInput";

export const PasswordToggleFieldToggle = forwardRef<
  ElementRef<typeof R.Toggle>,
  ComponentPropsWithoutRef<typeof R.Toggle>
>(({ className, children, onMouseDown, ...props }, ref) => (
  <R.Toggle
    ref={ref}
    className={cn(
      "sketch-focus absolute inset-y-0 right-0 z-10 flex items-center px-3",
      "font-hand text-sm text-graphite hover:text-ink",
      className,
    )}
    onMouseDown={(e) => {
      // Keep focus (and gaze) on the input
      e.preventDefault();
      onMouseDown?.(e);
    }}
    {...props}
  >
    {children ?? <PasswordToggleFieldSlot hidden="Show" visible="Hide" />}
  </R.Toggle>
));
PasswordToggleFieldToggle.displayName = "PasswordToggleFieldToggle";

export const PasswordToggleFieldSlot = R.Slot;
export const PasswordToggleFieldIcon = R.Icon;

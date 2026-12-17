"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { forwardRef } from "react";
import { cn } from "../lib/cn";
import { WashiTape } from "../doodles";
import { sketchAnimateClass } from "../theme/sketch-animate-class";
import { Badge } from "./badge";

export type ProductCardProps = HTMLAttributes<HTMLElement> & {
  title: string;
  /** Optional Urdu title — rendered with `font-urdu` + `dir="rtl"`. */
  titleUr?: string | null;
  price?: string | null;
  imageSrc?: string | null;
  imageAlt?: string;
  /** Placeholder when no image (defaults to MamaJees). */
  imageFallback?: ReactNode;
  /** e.g. Advance order — rendered as Badge when string, or custom node. */
  badge?: ReactNode;
  /** Extra body content (spice meter, tags, …). */
  children?: ReactNode;
  /**
   * When set, root is `<a>`. For Next.js, prefer wrapping a div card with `<Link>`
   * instead of nesting links — omit `href` and wrap the card.
   */
  href?: string;
  /** Boil the outer sketch border. Inherit `SketchAnimateProvider` when omitted. */
  animate?: boolean;
};

/**
 * Storefront product tile: white stock card, photo mat + washi, title / price / badge.
 * Apps supply data; wrap with the app router `<Link>` or pass `href` for a plain anchor.
 */
export const ProductCard = forwardRef<HTMLElement, ProductCardProps>(
  (
    {
      className,
      title,
      titleUr,
      price,
      imageSrc,
      imageAlt = "",
      imageFallback,
      badge,
      children,
      href,
      animate,
      ...props
    },
    ref,
  ) => {
    const Comp = href ? "a" : "div";
    return (
      <Comp
        ref={ref as never}
        href={href}
        className={cn(
          "sketch-card sketch-tilt group block bg-card p-4 text-ink",
          sketchAnimateClass(animate),
          className,
        )}
        {...props}
      >
        <div className="sketch-card relative overflow-visible bg-paper-deep p-1.5">
          <WashiTape className="absolute -top-2 left-5 -rotate-6" />
          <div className="aspect-[4/3] overflow-hidden">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={imageAlt}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="font-display flex h-full items-center justify-center text-sm text-graphite opacity-70">
                {imageFallback ?? "MamaJees"}
              </div>
            )}
          </div>
        </div>
        <div className="mt-3 space-y-1">
          <h3 className="font-display text-lg leading-tight font-bold">{title}</h3>
          {titleUr ? (
            <p lang="ur" dir="rtl" className="font-urdu text-sm opacity-80">
              {titleUr}
            </p>
          ) : null}
          {price ? (
            <p className="font-display text-base font-bold">{price}</p>
          ) : null}
          {typeof badge === "string" ? (
            <Badge className="text-xs">{badge}</Badge>
          ) : (
            badge
          )}
          {children}
        </div>
      </Comp>
    );
  },
);
ProductCard.displayName = "ProductCard";

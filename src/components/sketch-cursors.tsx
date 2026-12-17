"use client";

import { useEffect, useId, useState } from "react";
import curNormal from "../assets/cursors/shar-mouse-outlined/001_shar-mouse_normal.png";
import curHelp from "../assets/cursors/shar-mouse-outlined/002_shar-mouse_help.png";
import curProgress from "../assets/cursors/shar-mouse-outlined/003_shar-mouse_progress.png";
import curWait from "../assets/cursors/shar-mouse-outlined/004_shar-mouse_wait.png";
import curCrosshair from "../assets/cursors/shar-mouse-outlined/005_shar-mouse_crosshair.png";
import curText from "../assets/cursors/shar-mouse-outlined/006_shar-mouse_text.png";
import curUnavailable from "../assets/cursors/shar-mouse-outlined/008_shar-mouse_unavailable.png";
import curVResize from "../assets/cursors/shar-mouse-outlined/009_shar-mouse_v-resize.png";
import curHResize from "../assets/cursors/shar-mouse-outlined/010_shar-mouse_h-resize.png";
import curDResize1 from "../assets/cursors/shar-mouse-outlined/011_shar-mouse_d-resize1.png";
import curDResize2 from "../assets/cursors/shar-mouse-outlined/012_shar-mouse_d-resize2.png";
import curMove from "../assets/cursors/shar-mouse-outlined/013_shar-mouse_move.png";
import curLink from "../assets/cursors/shar-mouse-outlined/015_shar-mouse_link-select.png";

const CLASS = "sketch-cursors";

function url(src: string, x: number, y: number, fallback: string) {
  return `url("${src}") ${x} ${y}, ${fallback}`;
}

function buildCss() {
  const c = {
    normal: url(curNormal, 4, 21, "default"),
    pointer: url(curLink, 10, 15, "pointer"),
    text: url(curText, 7, 25, "text"),
    notAllowed: url(curUnavailable, 23, 26, "not-allowed"),
    wait: url(curWait, 15, 27, "wait"),
    progress: url(curProgress, 4, 21, "progress"),
    help: url(curHelp, 4, 26, "help"),
    crosshair: url(curCrosshair, 21, 25, "crosshair"),
    vResize: url(curVResize, 8, 25, "ns-resize"),
    hResize: url(curHResize, 22, 26, "ew-resize"),
    dResize1: url(curDResize1, 16, 26, "nwse-resize"),
    dResize2: url(curDResize2, 16, 26, "nesw-resize"),
    move: url(curMove, 22, 25, "move"),
  };

  // Fine pointers only — leave system cursors on touch / coarse devices.
  return `
@media (pointer: fine) {
  html.${CLASS},
  html.${CLASS} body,
  html.${CLASS} .cursor-default {
    cursor: ${c.normal};
  }
  html.${CLASS} a,
  html.${CLASS} button,
  html.${CLASS} summary,
  html.${CLASS} select,
  html.${CLASS} label[for],
  html.${CLASS} [role="button"],
  html.${CLASS} [role="link"],
  html.${CLASS} [role="option"],
  html.${CLASS} [role="tab"],
  html.${CLASS} input[type="button"],
  html.${CLASS} input[type="submit"],
  html.${CLASS} input[type="reset"],
  html.${CLASS} input[type="checkbox"],
  html.${CLASS} input[type="radio"],
  html.${CLASS} .cursor-pointer {
    cursor: ${c.pointer};
  }
  html.${CLASS} input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]),
  html.${CLASS} textarea,
  html.${CLASS} [contenteditable="true"],
  html.${CLASS} .cursor-text {
    cursor: ${c.text};
  }
  html.${CLASS} :disabled,
  html.${CLASS} [aria-disabled="true"],
  html.${CLASS} .cursor-not-allowed {
    cursor: ${c.notAllowed};
  }
  html.${CLASS} .cursor-wait { cursor: ${c.wait}; }
  html.${CLASS} .cursor-progress { cursor: ${c.progress}; }
  html.${CLASS} .cursor-help { cursor: ${c.help}; }
  html.${CLASS} .cursor-crosshair { cursor: ${c.crosshair}; }
  html.${CLASS} .cursor-ns-resize,
  html.${CLASS} .cursor-row-resize { cursor: ${c.vResize}; }
  html.${CLASS} .cursor-ew-resize,
  html.${CLASS} .cursor-col-resize { cursor: ${c.hResize}; }
  html.${CLASS} .cursor-nwse-resize { cursor: ${c.dResize1}; }
  html.${CLASS} .cursor-nesw-resize { cursor: ${c.dResize2}; }
  html.${CLASS} .cursor-move,
  html.${CLASS} .cursor-grab,
  html.${CLASS} .cursor-all-scroll { cursor: ${c.move}; }
}
`;
}

export type SketchCursorsProps = {
  /** Apply Shar Mouse cursors. Default true. */
  enabled?: boolean;
  /** Bottom-right “cursors by shar” credit when enabled. Default true. */
  attribution?: boolean;
};

/**
 * Sharlene Yap “Mousey Cursor” (outlined) pack.
 * Mount once near the root. Not covered by package MIT — see ATTRIBUTION.md.
 */
export function SketchCursors({ enabled = true, attribution = true }: SketchCursorsProps) {
  const styleId = useId().replace(/:/g, "");
  const [finePointer, setFinePointer] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const id = `mamajees-sketch-cursors-${styleId}`;
    let styleEl = document.getElementById(id) as HTMLStyleElement | null;

    if (!enabled) {
      root.classList.remove(CLASS);
      styleEl?.remove();
      return;
    }

    root.classList.add(CLASS);
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = id;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = buildCss();

    return () => {
      root.classList.remove(CLASS);
      styleEl?.remove();
    };
  }, [enabled, styleId]);

  if (!enabled || !attribution || !finePointer) return null;

  return (
    <a
      href="https://www.sharyap.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-3 bottom-2 z-50 font-body text-[11px] text-ink/45 underline-offset-2 transition-colors hover:text-ink/80 hover:underline"
    >
      cursors by shar
    </a>
  );
}

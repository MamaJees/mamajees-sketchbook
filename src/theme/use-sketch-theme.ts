import { useCallback, useEffect, useSyncExternalStore } from "react";

export type SketchTheme = "light" | "dark" | "system";

const STORAGE_KEY = "mamajees-sketch-theme";

function getSystemDark() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function applyTheme(theme: SketchTheme) {
  const root = document.documentElement;
  // better-motion: suppress transitions during theme swap so colors don't smear
  root.classList.add("sketch-theme-switching");
  const dark = theme === "dark" || (theme === "system" && getSystemDark());
  root.classList.toggle("dark", dark);
  // force style flush, then restore transitions next frame
  void root.offsetHeight;
  requestAnimationFrame(() => {
    root.classList.remove("sketch-theme-switching");
  });
}

function readStored(): SketchTheme {
  const v = localStorage.getItem(STORAGE_KEY);
  if (v === "light" || v === "dark" || v === "system") return v;
  return "system";
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", cb);
  window.addEventListener("mamajees-sketch-theme", cb);
  return () => {
    window.removeEventListener("storage", cb);
    mq.removeEventListener("change", cb);
    window.removeEventListener("mamajees-sketch-theme", cb);
  };
}

function getSnapshot(): SketchTheme {
  return readStored();
}

function getServerSnapshot(): SketchTheme {
  return "system";
}

/** Blocking script string — inject in <head> to avoid flash. */
export const sketchThemeScript = `(function(){try{var k=${JSON.stringify(STORAGE_KEY)};var t=localStorage.getItem(k)||"system";var d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

export function useSketchTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setTheme = useCallback((next: SketchTheme) => {
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
    window.dispatchEvent(new Event("mamajees-sketch-theme"));
  }, []);

  const resolved = theme === "system" ? (typeof window !== "undefined" && getSystemDark() ? "dark" : "light") : theme;

  return { theme, setTheme, resolved };
}

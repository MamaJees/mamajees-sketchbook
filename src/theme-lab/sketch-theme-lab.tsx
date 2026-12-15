import { useCallback, useEffect, useMemo, useState } from "react";
import { cn } from "../lib/cn";
import { Button } from "../components/button";
import { applySketchPalette, clearSketchPalette } from "./apply-palette";
import {
  getSketchThemePreset,
  SKETCH_THEME_PRESETS,
  TOKEN_KEYS,
  type SketchThemePreset,
  type SketchTokenMap,
} from "./presets";

const STORAGE_KEY = "mamajees-sketch-palette";

type Stored = {
  presetId: string;
  light: SketchTokenMap;
  dark: SketchTokenMap;
};

function readStored(): Stored | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Stored;
  } catch {
    return null;
  }
}

function writeStored(data: Stored) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function cloneMap(m: SketchTokenMap): SketchTokenMap {
  return { ...m };
}

export type SketchThemeLabProps = {
  className?: string;
  /** Current appearance — which map is edited / applied. */
  appearance?: "light" | "dark";
};

export function SketchThemeLab({ className, appearance = "light" }: SketchThemeLabProps) {
  const defaults = SKETCH_THEME_PRESETS[0]!;
  const [presetId, setPresetId] = useState(defaults.id);
  const [light, setLight] = useState(() => cloneMap(defaults.light));
  const [dark, setDark] = useState(() => cloneMap(defaults.dark));
  const [copied, setCopied] = useState(false);

  const active = appearance === "dark" ? dark : light;
  const setActive = appearance === "dark" ? setDark : setLight;

  // Hydrate from localStorage once
  useEffect(() => {
    const stored = readStored();
    if (!stored) return;
    setPresetId(stored.presetId);
    setLight(cloneMap(stored.light));
    setDark(cloneMap(stored.dark));
  }, []);

  // Apply whenever active map or appearance changes
  useEffect(() => {
    applySketchPalette(active);
    writeStored({ presetId, light, dark });
  }, [active, appearance, presetId, light, dark]);

  const selectPreset = useCallback((preset: SketchThemePreset) => {
    setPresetId(preset.id);
    setLight(cloneMap(preset.light));
    setDark(cloneMap(preset.dark));
  }, []);

  const updateToken = useCallback(
    (key: keyof SketchTokenMap, value: string) => {
      setActive((prev) => ({ ...prev, [key]: value }));
      setPresetId("custom");
    },
    [setActive],
  );

  const resetPreset = useCallback(() => {
    const p = getSketchThemePreset(presetId === "custom" ? "mamajees" : presetId) ?? defaults;
    selectPreset(p);
  }, [presetId, defaults, selectPreset]);

  const clearAll = useCallback(() => {
    clearSketchPalette();
    selectPreset(defaults);
    localStorage.removeItem(STORAGE_KEY);
  }, [defaults, selectPreset]);

  const json = useMemo(
    () => JSON.stringify({ id: presetId, light, dark }, null, 2),
    [presetId, light, dark],
  );

  const copyJson = useCallback(async () => {
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [json]);

  return (
    <div className={cn("sketch-card space-y-4 bg-card p-4 md:p-6", className)}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-display text-xl text-ink">Theme lab</p>
          <p className="font-body text-sm text-graphite">
            Presets + live color inputs. Editing{" "}
            <span className="text-ink">{appearance}</span> tokens (header toggle switches
            appearance).
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" className="min-h-9 px-4 py-2 text-base" onClick={resetPreset}>
            Reset preset
          </Button>
          <Button type="button" variant="ghost" className="min-h-9 px-4 py-2 text-base" onClick={clearAll}>
            Clear
          </Button>
          <Button type="button" variant="outline" className="min-h-9 px-4 py-2 text-base" onClick={copyJson}>
            {copied ? "Copied" : "Copy JSON"}
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="listbox" aria-label="Theme presets">
        {SKETCH_THEME_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="option"
            aria-selected={presetId === p.id}
            onClick={() => selectPreset(p)}
            className={cn(
              "sketch-btn sketch-focus font-hand px-3 py-1.5 text-sm",
              presetId === p.id ? "bg-accent text-paper" : "bg-paper-deep text-ink",
            )}
          >
            {p.label}
          </button>
        ))}
        {presetId === "custom" && (
          <span className="font-hand self-center text-sm text-graphite">custom</span>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {TOKEN_KEYS.map((key) => (
          <label key={key} className="font-body flex flex-col gap-1 text-xs text-graphite">
            <span className="uppercase tracking-wide">{key}</span>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={normalizeHex(active[key])}
                onChange={(e) => updateToken(key, e.target.value)}
                className="h-9 w-12 cursor-pointer rounded border-0 bg-transparent p-0"
                aria-label={`${key} color`}
              />
              <input
                type="text"
                value={active[key]}
                onChange={(e) => updateToken(key, e.target.value)}
                className="sketch-input sketch-focus font-body min-w-0 flex-1 bg-card px-2 py-1.5 text-sm text-ink"
                spellCheck={false}
              />
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}

function normalizeHex(value: string): string {
  const v = value.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(v)) return v;
  if (/^#[0-9a-fA-F]{3}$/.test(v)) {
    const r = v[1]!;
    const g = v[2]!;
    const b = v[3]!;
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  return "#000000";
}

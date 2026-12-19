/** Snap `n` onto the min/step grid and clamp to [min, max]. */
export function clampQuantity(n: number, min: number, max: number, step: number) {
  if (!Number.isFinite(n) || !Number.isFinite(min) || !Number.isFinite(max)) return min;
  const s = step > 0 && Number.isFinite(step) ? step : 1;
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  const snapped = lo + Math.round((n - lo) / s) * s;
  return Math.min(hi, Math.max(lo, snapped));
}

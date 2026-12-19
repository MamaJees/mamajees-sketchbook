/** Fails if QuantityPicker clamp/snap logic drifts. Run after `npm run build`. */
import { clampQuantity } from "../dist/lib/clamp-quantity.js";

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

assert(clampQuantity(0, 1, 20, 1) === 1, "below min");
assert(clampQuantity(21, 1, 20, 1) === 20, "above max");
assert(clampQuantity(3.4, 1, 20, 1) === 3, "snap down");
assert(clampQuantity(3.6, 1, 20, 1) === 4, "snap up");
assert(clampQuantity(4, 0, 10, 2) === 4, "even step");
assert(clampQuantity(5, 0, 10, 2) === 6, "odd snaps to grid");
assert(clampQuantity(Number.NaN, 1, 9, 1) === 1, "NaN → min");
assert(clampQuantity(7, 1, 9, 0) === 7, "bad step treated as 1");
console.log("quantity-picker clamp ok");

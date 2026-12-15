import { type ColorShade, getColorHash, hashCode } from "../lib/doodlatar-colors";

export type BlobVariant = 0 | 1 | 2;
export type Critter = "blob" | "cat" | "bean" | "bird" | "chilli";

export type DoodlatarTraits = {
  seed: string;
  critter: Critter;
  variant: BlobVariant;
  eyeGap: number;
  pupilSize: number;
  mouth: "smile" | "flat" | "o" | "mew" | "beak";
  cheek: boolean;
  whiskers: boolean;
  accessory: "none" | "bow" | "hat" | "leaf";
  color: ColorShade;
  /** SVG path for the body silhouette (viewBox 0 0 64 64). */
  path: string;
};

/** @deprecated Use DoodlatarTraits */
export type DoodleBlobTraits = DoodlatarTraits;

const BLOB_PATHS: Record<BlobVariant, string> = {
  0: "M32 6c12-2 24 8 26 20 2 14-6 28-20 30-12 2-26-6-28-18-2-14 8-30 22-32z",
  1: "M30 8c14-4 26 6 28 18 3 16-8 28-22 30-14 2-24-10-26-22C8 20 16 10 30 8z",
  2: "M34 7c10-1 22 10 23 22 1 13-9 26-22 28-14 2-24-8-26-20-2-13 12-29 25-30z",
};

const BEAN_PATHS: Record<BlobVariant, string> = {
  0: "M22 14c10-8 28-6 34 8 6 14-2 30-16 34-14 4-28-6-30-20-2-12 4-18 12-22z",
  1: "M18 20c8-12 26-14 34-2 8 12 4 28-10 34-14 6-28-2-30-16-2-12 2-14 6-16z",
  2: "M24 12c12-6 26 0 30 14 4 14-6 28-20 30-14 2-24-10-24-22 0-10 4-18 14-22z",
};

const CAT_PATHS: Record<BlobVariant, string> = {
  0: "M12 22 L18 6 L26 18 C28 14 36 14 38 18 L46 6 L52 22 C56 28 56 42 46 50 C38 56 26 56 18 50 C8 42 8 28 12 22 Z",
  1: "M10 24 L16 8 L24 20 C30 12 40 14 42 20 L50 8 L56 26 C58 34 54 46 44 52 C34 58 22 56 14 48 C6 40 6 30 10 24 Z",
  2: "M14 20 L20 4 L28 16 C32 12 40 12 44 16 L52 4 L58 22 C60 30 56 44 46 50 C36 56 24 54 16 46 C8 38 8 28 14 20 Z",
};

/** Round bird body + little crest notch via path bumps */
const BIRD_PATHS: Record<BlobVariant, string> = {
  0: "M18 28c2-14 14-20 28-16 10 3 16 14 12 26-3 10-14 16-26 14-12-2-18-12-14-24z",
  1: "M16 30c4-16 18-22 30-14 10 6 14 18 8 28-5 9-18 14-28 10C16 50 10 40 16 30z",
  2: "M20 26c0-12 12-20 26-16 12 4 16 16 12 26-4 12-16 18-28 14-10-3-14-14-10-24z",
};

/** Chilli pepper body (pointy tip) */
const CHILLI_PATHS: Record<BlobVariant, string> = {
  0: "M36 10c-2 6 2 10 0 14-6 14-18 24-24 22 10-2 18-12 22-22 1-4-2-8 2-14z",
  1: "M38 8c-4 8 0 12-2 18-8 16-20 26-28 22 12 0 20-12 26-22 2-4 0-10 4-18z",
  2: "M34 12c0 6 4 10 2 16-6 14-16 24-24 20 8 2 16-10 20-20 2-4-2-10 2-16z",
};

const CRITTERS: Critter[] = ["blob", "cat", "bean", "bird", "chilli"];
const ACCESSORIES = ["none", "bow", "hat", "leaf"] as const;

function pathsFor(critter: Critter): Record<BlobVariant, string> {
  switch (critter) {
    case "cat":
      return CAT_PATHS;
    case "bean":
      return BEAN_PATHS;
    case "bird":
      return BIRD_PATHS;
    case "chilli":
      return CHILLI_PATHS;
    default:
      return BLOB_PATHS;
  }
}

/** Deterministic doodle face traits for a seed (login name, email, etc.). */
export function getDoodlatarTraits(seed: string): DoodlatarTraits {
  const key = seed || "anonymous";
  const h = Math.abs(hashCode(key));
  const critter = CRITTERS[h % CRITTERS.length]!;
  const variant = ((h >>> 3) % 3) as BlobVariant;
  const eyeGap = 9 + (h % 6);
  const pupilSize = 2.1 + ((h >>> 4) % 12) / 10;
  const mouthRoll = (h >>> 8) % 5;
  let mouth: DoodlatarTraits["mouth"] =
    mouthRoll === 0
      ? "smile"
      : mouthRoll === 1
        ? "flat"
        : mouthRoll === 2
          ? "o"
          : mouthRoll === 3
            ? "mew"
            : "beak";
  if (critter === "bird") mouth = mouthRoll % 2 === 0 ? "beak" : "o";
  if (critter === "chilli" && mouth === "beak") mouth = "mew";
  const cheek = ((h >>> 12) & 1) === 1;
  const whiskers = critter === "cat";
  let accessory: DoodlatarTraits["accessory"] = ACCESSORIES[(h >>> 16) % ACCESSORIES.length]!;
  if (critter === "chilli") accessory = "leaf";
  else if (accessory === "leaf") accessory = "none";
  else if (critter === "bird" && accessory === "none") accessory = "hat";
  return {
    seed: key,
    critter,
    variant,
    eyeGap,
    pupilSize,
    mouth,
    cheek,
    whiskers,
    accessory,
    color: getColorHash(key),
    path: pathsFor(critter)[variant],
  };
}

/** @deprecated Use getDoodlatarTraits */
export const getDoodleBlobTraits = getDoodlatarTraits;

/** Find a seed that yields a given critter (for demos). */
export function seedForCritter(critter: Critter, prefer = critter): string {
  for (let i = 0; i < 400; i++) {
    const s = `${prefer}-${i}`;
    if (getDoodlatarTraits(s).critter === critter) return s;
  }
  return prefer;
}

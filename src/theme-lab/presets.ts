export type SketchTokenMap = {
  paper: string;
  paperDeep: string;
  card: string;
  ink: string;
  graphite: string;
  pen: string;
  accent: string;
  coral: string;
  peach: string;
  sky: string;
};

export type SketchThemePreset = {
  id: string;
  label: string;
  light: SketchTokenMap;
  dark: SketchTokenMap;
};

export const TOKEN_KEYS = [
  "paper",
  "paperDeep",
  "card",
  "ink",
  "graphite",
  "pen",
  "accent",
  "coral",
  "peach",
  "sky",
] as const satisfies readonly (keyof SketchTokenMap)[];

/** Default MamaJees palette (matches theme.css). */
export const MAMAJEES_LIGHT: SketchTokenMap = {
  paper: "#fbfaf7",
  paperDeep: "#f3f0e9",
  card: "#ffffff",
  ink: "#1f1d1a",
  graphite: "#57534c",
  pen: "#1f1d1a",
  accent: "#e0603f",
  coral: "#e0603f",
  peach: "#ffd8c8",
  sky: "#d9e3ff",
};

export const MAMAJEES_DARK: SketchTokenMap = {
  paper: "#1a1917",
  paperDeep: "#252422",
  card: "#252422",
  ink: "#fbfaf7",
  graphite: "#c4bfb6",
  pen: "#fbfaf7",
  accent: "#d9e3ff",
  coral: "#ff7a5c",
  peach: "#e8c4b8",
  sky: "#2b4fc9",
};

export const SKETCH_THEME_PRESETS: SketchThemePreset[] = [
  {
    id: "mamajees",
    label: "MamaJees",
    light: MAMAJEES_LIGHT,
    dark: MAMAJEES_DARK,
  },
  {
    id: "matcha",
    label: "Matcha",
    light: {
      paper: "#f4f7f0",
      paperDeep: "#e6efe0",
      card: "#ffffff",
      ink: "#1a2e1c",
      graphite: "#4a6350",
      pen: "#1a2e1c",
      accent: "#5a9e3e",
      coral: "#c45c3e",
      peach: "#dcecc8",
      sky: "#c8e0d0",
    },
    dark: {
      paper: "#141a14",
      paperDeep: "#1e281e",
      card: "#1e281e",
      ink: "#e8f0e4",
      graphite: "#a0b8a4",
      pen: "#e8f0e4",
      accent: "#9fd67a",
      coral: "#e07a5c",
      peach: "#3a4a32",
      sky: "#2d6b4a",
    },
  },
  {
    id: "blueberry",
    label: "Blueberry",
    light: {
      paper: "#f5f6fa",
      paperDeep: "#e8eaf2",
      card: "#ffffff",
      ink: "#1a1c2e",
      graphite: "#55586e",
      pen: "#1a1c2e",
      accent: "#4f5bd5",
      coral: "#e0603f",
      peach: "#d8dcf8",
      sky: "#c8d0ff",
    },
    dark: {
      paper: "#12141f",
      paperDeep: "#1c1f30",
      card: "#1c1f30",
      ink: "#eef0fa",
      graphite: "#a8acc4",
      pen: "#eef0fa",
      accent: "#a8b0ff",
      coral: "#ff7a5c",
      peach: "#3a3e5c",
      sky: "#3a4fc9",
    },
  },
  {
    id: "chili",
    label: "Chili",
    light: {
      paper: "#fdf6f2",
      paperDeep: "#f5e6dc",
      card: "#ffffff",
      ink: "#2a1410",
      graphite: "#6b4540",
      pen: "#2a1410",
      accent: "#d32f2f",
      coral: "#d32f2f",
      peach: "#ffc9b8",
      sky: "#ffe0d4",
    },
    dark: {
      paper: "#1a1210",
      paperDeep: "#2a1c18",
      card: "#2a1c18",
      ink: "#fdf2ee",
      graphite: "#c4a09a",
      pen: "#fdf2ee",
      accent: "#ff6b5c",
      coral: "#ff6b5c",
      peach: "#4a3028",
      sky: "#8b3a2a",
    },
  },
  {
    id: "chalkboard",
    label: "Chalkboard",
    light: {
      paper: "#2a3228",
      paperDeep: "#222820",
      card: "#343c30",
      ink: "#f2efe6",
      graphite: "#b8c0ae",
      pen: "#f2efe6",
      accent: "#f0d060",
      coral: "#e8886a",
      peach: "#4a5440",
      sky: "#6a90c0",
    },
    dark: {
      paper: "#1a2018",
      paperDeep: "#121610",
      card: "#242a20",
      ink: "#f5f2e8",
      graphite: "#a8b0a0",
      pen: "#f5f2e8",
      accent: "#ffe066",
      coral: "#ff9a78",
      peach: "#3a4034",
      sky: "#5080c0",
    },
  },
  {
    id: "sakura",
    label: "Sakura",
    light: {
      paper: "#fdf6f8",
      paperDeep: "#f5e6ec",
      card: "#ffffff",
      ink: "#2e1820",
      graphite: "#6e4a58",
      pen: "#2e1820",
      accent: "#e07098",
      coral: "#e06070",
      peach: "#ffd0e0",
      sky: "#f0d8e8",
    },
    dark: {
      paper: "#1a1216",
      paperDeep: "#261820",
      card: "#261820",
      ink: "#faf0f4",
      graphite: "#c4a8b4",
      pen: "#faf0f4",
      accent: "#f0a0c0",
      coral: "#ff8a9a",
      peach: "#4a3040",
      sky: "#8a4a6a",
    },
  },
  {
    id: "midnight-kitchen",
    label: "Midnight kitchen",
    light: {
      paper: "#1c1a22",
      paperDeep: "#15141a",
      card: "#282630",
      ink: "#f8f4f0",
      graphite: "#b0a8b8",
      pen: "#f8f4f0",
      accent: "#ff6a4a",
      coral: "#ff6a4a",
      peach: "#3a3438",
      sky: "#6a8ae0",
    },
    dark: {
      paper: "#0e0c12",
      paperDeep: "#08070a",
      card: "#1a1820",
      ink: "#faf6f2",
      graphite: "#a098a8",
      pen: "#faf6f2",
      accent: "#ff7a5c",
      coral: "#ff7a5c",
      peach: "#2e2830",
      sky: "#4a6ad0",
    },
  },
];

export function getSketchThemePreset(id: string): SketchThemePreset | undefined {
  return SKETCH_THEME_PRESETS.find((p) => p.id === id);
}

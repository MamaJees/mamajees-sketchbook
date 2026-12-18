# @mamajees/sketchbook

MamaJees **default** design system: playful food sketchbook tokens + doodle UI. **Radix** owns accessible behavior; this package wraps it with sketch chrome, rough SVG edges, food doodles, and scene helpers. **Doodlatar** avatars are a separate package ([`@mamajees/doodlatar`](https://www.npmjs.com/package/@mamajees/doodlatar) on npm), re-exported here for convenience.

**Type:** Shantell Sans Variable (headings, bold + `INFM` bounce) + Farsan (body) + Marhey (Urdu titles) + Noto Nastaliq Urdu (Urdu body). Faces are vendored — import `@mamajees/sketchbook/fonts.css`.

**Colors:** Warm sketchbook paper (`#fbfaf7`). Theme **accent** flips — light sharp coral-orange (`#e0603f`), dark soft sky-blue (`#d9e3ff`). Peach washes, ink, graphite. `aqua` aliases `sky`.

**Icons:** Hand food doodles on the package root; **all Lucide icons** doodlized at `@mamajees/sketchbook/icons`. Scene: `WashiTape`, `SketchScene`. Licenses: [ATTRIBUTION.md](./ATTRIBUTION.md).

**Implementation / code source of truth:** this package (`src/`) plus the playground gallery (`npm run dev` / [mamajees.github.io/mamajees-sketchbook](https://mamajees.github.io/mamajees-sketchbook/)). **Do not invent** sketch chrome, button washes, tape, or product cards in consuming apps (`mamajees-udcop`, custom-login) — change this repo and demo it in `playground/App.tsx`, then bump consumers.

**Brand / intent SoT:** [exploration `docs/design/DESIGN.md`](https://github.com/Ahmed-Mohiuddin-Shah/exploration/blob/main/docs/design/DESIGN.md) (local clone may differ).

**Paper canvas:** never set the CSS `background` shorthand on `.sketch-canvas` in apps — it wipes the package dotted wash. Override `background-color` only if needed.

## Install

Until the package is on the npm registry:

```bash
npm install github:MamaJees/mamajees-sketchbook#v0.6.3
```

When published:

```bash
npm install @mamajees/sketchbook@^0.6.3
```

Local path while developing the package:

```bash
npm install ~/Documents/projects/mamajees-sketchbook
# or file:../mamajees-sketchbook
```

**Peers:** `react` ^19, `react-dom` ^19, `tailwindcss` ^4, `radix-ui`, `lucide-react`.

## CSS

```css
@import "tailwindcss";
@import "@mamajees/sketchbook/fonts.css";
@import "@mamajees/sketchbook/theme.css";
@import "@mamajees/sketchbook/utilities.css";
@source "../node_modules/@mamajees/sketchbook/dist";
```

Fonts ship inside the package (OFL). No Google Fonts or `@fontsource/*` required.

**Font flash:** faces use `font-display: swap`. Preload the two first-paint Latin files in `<head>` so they resolve before paint (same URLs the CSS will use). Do **not** put font binaries in `localStorage` — that is only for the tiny theme preference (`sketchThemeScript`). The browser HTTP cache handles repeat visits.

```html
<link
  rel="preload"
  href="/node_modules/@mamajees/sketchbook/dist/fonts/files/shantell-sans-latin-full-normal.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>
<link
  rel="preload"
  href="/node_modules/@mamajees/sketchbook/dist/fonts/files/farsan-latin-400-normal.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>
```

Stable package exports (frameworks may prefer these): `@mamajees/sketchbook/fonts/shantell-latin.woff2`, `@mamajees/sketchbook/fonts/farsan-latin.woff2`. In Next.js, `next/font/local` against those files (with `preload: true`) is the preferred consumer path.

Mount filters + cursors once in the root layout (filters required for sketch outlines; cursors default on):

```tsx
import { RoughFilters, SketchCursors } from "@mamajees/sketchbook";

export function RootLayout({ children }) {
  return (
    <>
      <RoughFilters />
      <SketchCursors /> {/* enabled + “cursors by shar” credit by default */}
      {children}
    </>
  );
}
```

Pass `enabled={false}` (or `attribution={false}`) to turn cursors / the credit chip off. See [ATTRIBUTION.md](./ATTRIBUTION.md) for Shar Mouse terms (not covered by package MIT).

**Scrollbars:** importing `utilities.css` doodlizes the native window scrollbar. Use `ScrollArea` / `SketchScrollbar` for in-app scroll regions (rough ink thumb).

Optional anti-flash theme script (class strategy on `<html>`):

```tsx
import { sketchThemeScript } from "@mamajees/sketchbook";
// <script dangerouslySetInnerHTML={{ __html: sketchThemeScript }} />
```

## Usage

```tsx
import {
  Button,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  Doodlatar,
  WashiTape,
  SketchScene,
} from "@mamajees/sketchbook";
import { Check, ShoppingCart } from "@mamajees/sketchbook/icons";

<Button leadingIcon={<ShoppingCart />}>Order</Button>
<Check className="size-5" />
<Doodlatar seed="user@example.com" name="Ayesha" />
```

Prefer importing avatars from `@mamajees/doodlatar` directly (and `@mamajees/doodlatar/doodlatar.css` + `<DoodlatarRoughFilters />`). Root re-exports remain for existing sketchbook imports.

**PhotoCarousel:** multi-image gallery with paper transitions `polaroid` | `calendar` | `washi` | `random`, optional thumbs, and a CSS **FocusLens** doodle magnifier (zoom inside the glass circle, handle outside). Default `activation="auto"` (hover on fine pointers, press on touch); override with `hover` / `press`. Optional `autoScrollMs` (e.g. `5000`) auto-advances; pauses while the pointer/finger is over the carousel and when `prefers-reduced-motion` is on. Keyboard pin with Enter/Space; Escape clears. Under `prefers-reduced-motion`, slides cross-fade without tear/peel travel.

**WarmTooltip:** `WarmTooltipProvider` + `WarmTooltip` / `WarmTooltipTrigger` / `WarmTooltipContent` — peach/paper sketch tip with warm-group delay (first open waits; siblings open instantly while warm). Keep thin `Tooltip*` for navy ink tips.

Light/dark: toggle the `dark` class on `document.documentElement`, or use `useSketchTheme()`. Primary buttons use `bg-accent` (orange ↔ blue with theme).

**Alive boil:** off by default. Wrap with `SketchAnimateProvider animate` (or `animate={true}` on a control) so sketch borders, doodle icons, and scribble underlines wiggle. Explicit `animate={false}` freezes an instance even inside a live provider. Honors `prefers-reduced-motion`.

**Cursors:** `<SketchCursors />` (default on) applies Sharlene Yap’s Mousey pack and shows the bottom-right credit when enabled.

Regenerate doodlized Lucide exports after upgrading `lucide-react`:

```bash
npm run generate:icons
```

## Develop

```bash
npm install
npm run dev      # gallery at http://localhost:5173
npm run build    # dist/ for publish
npm run check:doodlatar
```

**Gaze:** wrap fields in `SketchFieldCompanion` (`lookAwayOnReveal` for password). **Theme lab:** `SketchThemeLab` + `SKETCH_THEME_PRESETS` / `applySketchPalette`.

## Host the demo (GitHub Pages)

Public gallery: `https://mamajees.github.io/mamajees-sketchbook/`

The workflow builds the Vite playground into `playground-dist` and pushes it to the **`gh-pages`** branch (do **not** deploy `main` — that serves the Vite source and shows a blank page).

1. Push to `main` (or run **Actions → Deploy playground to GitHub Pages → Run workflow**)
2. Wait for that workflow to finish (creates/updates `gh-pages`)
3. **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **`gh-pages`** / **`/(root)`** → Save
4. Open https://mamajees.github.io/mamajees-sketchbook/ (hard-refresh if cached)

Local production-like preview:

```bash
npm run build:playground
npm run preview:playground
```

## License

MIT — see also [ATTRIBUTION.md](./ATTRIBUTION.md) for third-party fonts and Lucide/Feather.

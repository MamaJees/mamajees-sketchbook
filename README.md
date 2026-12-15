# @mamajees/sketchbook

MamaJees storefront design tokens and doodle UI. **Radix** owns accessible behavior; this package wraps it with cream/terracotta/navy sketch chrome, rough SVG edges, food doodles, and **Doodlatar** (seeded critter faces).

**Type:** Shantell Sans Variable (headings, bold + `INFM` bounce) + Farsan (body) + Aref Ruqaa (Urdu titles) + Noto Nastaliq Urdu (Urdu body).

**Icons:** Hand food doodles on the package root; **all Lucide icons** doodlized at `@mamajees/sketchbook/icons`. Licenses and credits: [ATTRIBUTION.md](./ATTRIBUTION.md).

Visual source of truth: [exploration `docs/design/DESIGN.md`](https://github.com/Ahmed-Mohiuddin-Shah/exploration/blob/main/docs/design/DESIGN.md) (local clone may differ).

## Install

Until the package is on the npm registry:

```bash
npm install github:Ahmed-Mohiuddin-Shah/mamajees-sketchbook#v0.1.0
```

When published:

```bash
npm install @mamajees/sketchbook
```

**Peers:** `react` ^19, `react-dom` ^19, `tailwindcss` ^4, `radix-ui`, `lucide-react`.

## CSS

```css
@import "tailwindcss";
@import "@mamajees/sketchbook/theme.css";
@import "@mamajees/sketchbook/utilities.css";
@source "../node_modules/@mamajees/sketchbook/dist";
```

Mount filters once in the root layout (required for sketch outlines and doodle icons):

```tsx
import { RoughFilters } from "@mamajees/sketchbook";

export function RootLayout({ children }) {
  return (
    <>
      <RoughFilters />
      {children}
    </>
  );
}
```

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
} from "@mamajees/sketchbook";
import { Check, ShoppingCart } from "@mamajees/sketchbook/icons";

<Button leadingIcon={<ShoppingCart />}>Order</Button>
<Check className="size-5" />
<Doodlatar seed="user@example.com" name="Ayesha" />
```

Light/dark: toggle the `dark` class on `document.documentElement`, or use `useSketchTheme()`.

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

## License

MIT — see also [ATTRIBUTION.md](./ATTRIBUTION.md) for third-party fonts and Lucide/Feather.

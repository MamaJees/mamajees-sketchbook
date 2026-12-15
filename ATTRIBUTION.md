# Attribution

`@mamajees/sketchbook` builds on open fonts and icon paths. Thank you to the people who made them.

## Icons

### Lucide

Doodlized icons under `@mamajees/sketchbook/icons` are [Lucide](https://lucide.dev) SVG paths rendered with Sketchbook stroke defaults and rough SVG filters. They are **not** a separate glyph set.

- License: [ISC](https://github.com/lucide-icons/lucide/blob/main/LICENSE)
- Copyright: Lucide Contributors

Lucide is based on [Feather](https://feathericons.com):

- License: [MIT](https://github.com/feathericons/feather/blob/main/LICENSE)
- Copyright (c) 2013-2023 Cole Bemis

### Hand doodles

Food / sketch doodles in `@mamajees/sketchbook` (`Sun`, `Coffee`, `Whisk`, Steam, Chilli, etc.) are original MamaJees Sketchbook artwork.

**Doodlatar** critter avatars live in [`@mamajees/doodlatar`](https://github.com/MamaJees/mamajees-doodlatar) (re-exported here for convenience).

### Shar Mouse cursors (not MIT)

`<SketchCursors />` ships Sharlene Yap’s **Mousey Cursor** (outlined) PNG pack.

- Credit: [sharyap.com](https://www.sharyap.com/) / `@_yapsharlene` / `hi@sharyap.com`
- Terms: free for personal use; do **not** sell or monetize the cursors; do **not** claim them as your own
- These assets are **not** covered by the `@mamajees/sketchbook` MIT license
- When cursors are enabled, the component shows a fixed “cursors by shar” link (same credit as MamaJees custom-login)

## Fonts

WOFF2 files ship under `dist/fonts/` (import `@mamajees/sketchbook/fonts.css`). OFL texts in `dist/fonts/licenses/`. No Google Fonts CDN dependency.

### Shantell Sans

Used for headings (`font-display`) with the **INFM** (informal / bounce) axis.

- License: [SIL Open Font License 1.1](https://scripts.sil.org/OFL)
- [Shantell Sans](https://github.com/arrowtype/shantell-sans) by Shantell Martin & Arrow Type

### Farsan

Used for body / normal UI copy (`font-body`, `font-hand`).

- License: [SIL Open Font License 1.1](https://scripts.sil.org/OFL)
- [Farsan](https://fonts.google.com/specimen/Farsan) by Netvirta / Google Fonts distribution

### Marhey & Noto Nastaliq Urdu

Used for Urdu display (`font-urdu` → Marhey) and Urdu body (`font-urdu-body` → Nastaliq).

- Licenses: SIL Open Font License 1.1
- [Marhey](https://github.com/namelatype/Marhey), [Noto Nastaliq Urdu](https://github.com/notofonts/nastaliq-urdu)

## Using doodlized Lucide

```tsx
import { RoughFilters } from "@mamajees/sketchbook";
import { Check, ShoppingCart, doodlize } from "@mamajees/sketchbook/icons";
import { Home } from "lucide-react";

// Named doodlized exports (all Lucide icons)
<Check className="size-5" />

// Or wrap any Lucide icon yourself
const DoodleHome = doodlize(Home);
```

Mount `<RoughFilters />` once so `filter: url(#rough)` resolves.

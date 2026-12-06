# Sunrise

Omelora's shared design system — colors, spacing, typography, radii, shadows, and core UI components.

Designed to be reused across Bridge, Activities, and future Omelora web apps.

## Structure

```
src/
  theme.ts              # Design tokens (Hack Club–style single config)
  tailwind-preset.ts    # Tailwind theme wiring for consuming apps
  lib/cn.ts             # Tiny className helper
  components/
    Button.tsx
    Card.tsx
    Badge.tsx
    Input.tsx
    PageShell.tsx
  index.ts              # Public exports
```

## Usage (local package)

In a sibling app (`bridge`, `activities`, etc.):

```json
{
  "dependencies": {
    "@omelora/sunrise": "file:../sunrise"
  }
}
```

Wire tokens into Tailwind:

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss";
import { sunrisePreset } from "@omelora/sunrise";

const config: Config = {
  presets: [sunrisePreset],
  content: ["./src/**/*.{ts,tsx}", "../sunrise/src/**/*.{ts,tsx}"],
};

export default config;
```

Import components:

```tsx
import { Button, Card, Badge, Input, PageShell } from "@omelora/sunrise";
```

## Shared CSS tokens (any app, Tailwind or not)

`src/tokens.ts` holds the values every Omelora site shares: fonts by role, brand colors, neutrals, type sizes, spacing, radii and button sizes. `npm run build:css` turns it into `sunrise.css`, a set of `--sr-*` CSS variables.

```ts
// app/layout.tsx (or any root stylesheet)
import "@omelora/sunrise/sunrise.css";
```

```css
.card-title { font-family: var(--sr-font-ui); color: var(--sr-ink); }
.card-blurb { font-family: var(--sr-font-text); color: var(--sr-text-soft); }
.card-meta  { font-family: var(--sr-font-meta); font-size: var(--sr-text-sm); color: var(--sr-muted); }
```

Fonts by role:

| Variable | Font | Use for |
| --- | --- | --- |
| `--sr-font-ui` | DM Sans | headings, titles, buttons, inputs, small interface text |
| `--sr-font-text` | Sora | longer descriptions on main and basic pages |
| `--sr-font-meta` | Inter | grey detail lines and counts |
| `--sr-font-display` | Athletics | big display words |

**The rule:** Sora for anything people read as sentences, DM Sans for anything they scan or click.

| On a page | Font |
| --- | --- |
| Page titles and section headings | `--sr-font-ui` |
| Description paragraphs, instruction steps, story text, prose on the landing and text-only pages | `--sr-font-text` |
| Tags, buttons, form labels and inputs, sidebars, status lines ("44 of 75 spots filled") | `--sr-font-ui` |
| Small grey detail lines and counts | `--sr-font-meta` |
| Cards and lists on boards (activities, projects) | `--sr-font-ui`, never Sora |

The font variables read the next/font variables first (`--font-dm-sans`, `--font-sora`, `--font-inter`), so load those fonts with `variable:` set to those names.

To change a token, edit `src/tokens.ts`, run `npm run build:css`, and commit both files.

## Notes

- Hex values in `theme.ts` are placeholders. Swap them once you pull exact brand colors from Zite.
- `PageShell` is a layout shell (sidebar slot + header slot + main), not a full nav implementation.
- Keep this package lean; publish to npm later when Bridge/Activities are ready to share it.
# sunrise

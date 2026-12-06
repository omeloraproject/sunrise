/**
 * Sunrise web tokens: the values every Omelora site and app shares.
 *
 * This file is the single source. `npm run build:css` turns it into
 * `sunrise.css` (CSS variables named --sr-*), which any app can import,
 * Tailwind or not:
 *
 *   import "@omelora/sunrise/sunrise.css";
 *
 * Values match omelora.org. The older `theme.ts` scales stay as they are
 * for the Tailwind preset that Bridge and Activities already use.
 *
 * No imports here: the CSS build script reads this file directly with Node.
 */

/**
 * Fonts, by role. Each one reads the next/font variable first (for example
 * --font-dm-sans from `DM_Sans({ variable: "--font-dm-sans" })`), then the
 * plain font name, so apps that load fonts another way still work.
 */
export const fontRoles = {
  /** Headings, titles, buttons, inputs, labels, small interface text */
  ui: 'var(--font-dm-sans), "DM Sans", sans-serif',
  /** Longer descriptions and paragraphs on main and basic pages */
  text: 'var(--font-sora), "Sora", sans-serif',
  /** Small grey detail lines (host · hours · due date) and counts */
  meta: 'var(--font-inter), "Inter", sans-serif',
  /** Big display words */
  display: '"Athletics", sans-serif',
} as const;

export const brand = {
  /** Primary dark: selected pills, outline buttons, footer */
  navy: "#10245a",
  /** Links */
  blue: "#0a6fd1",
  /** Links on tinted backgrounds */
  blueDark: "#075aa8",
  /** Main call-to-action button */
  sun: "#ffc531",
  orange: "#f48926",
  red: "#f82c4e",
  pink: "#ff4da1",
  sky: "#09b5ff",
  cyan: "#02baff",
  lime: "#beea88",
  cream: "#fff8ed",
} as const;

export const neutral = {
  white: "#ffffff",
  /** Headings and titles */
  ink: "#111111",
  /** Body text */
  text: "#262626",
  /** Long paragraphs */
  textSoft: "#333333",
  /** Meta lines, counts, notes */
  muted: "#555555",
  placeholder: "#6b6b6b",
  /** Quiet fills: step numbers, sample boxes */
  surface: "#f2f2f0",
  /** Dividers */
  line: "#e4e7ec",
  /** Resting button and pill borders */
  border: "#e5e5e3",
  /** Input borders */
  borderStrong: "#c4c8cf",
  danger: "#b42318",
} as const;

/** Light backgrounds for callouts */
export const tint = {
  skyTint: "#eef8fe",
  skyEdge: "#a9d8f5",
} as const;

export const text = {
  xs: ".75rem",
  sm: ".88rem",
  base: "1rem",
  lg: "1.15rem",
  xl: "1.5rem",
  "2xl": "clamp(1.6rem, 2.6vw, 2.1rem)",
} as const;

/** 4px steps */
export const spacing = {
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  8: "32px",
  10: "40px",
  12: "48px",
  16: "64px",
} as const;

export const radius = {
  sm: ".5rem",
  md: ".8rem",
  lg: "1rem",
  xl: "1.5rem",
  full: "999px",
} as const;

export const button = {
  hSm: "38px",
  h: "40px",
  hLg: "54px",
  border: "1.5px",
  pressShadow: "inset 0 -3px 0 rgba(0, 0, 0, .12)",
} as const;

export const layout = {
  contentMax: "1200px",
  gutter: "24px",
  gutterPhone: "12px",
} as const;

/** Every group, keyed by the prefix its CSS variables get. */
export const tokens = {
  font: fontRoles,
  "": { ...brand, ...neutral, ...tint },
  text,
  space: spacing,
  radius,
  btn: button,
  layout,
} as const;

export type SunriseTokens = typeof tokens;

/**
 * Sunrise web tokens: the values every Omelora site and app shares.
 *
 * This file is the single source. `npm run build:css` turns it into
 * `sunrise.css` (CSS variables named --sr-*), which any app can import,
 * Tailwind or not:
 *
 *   import "@omelora/sunrise/sunrise.css";
 *
 * Values match omelora.org. The Tailwind scales Bridge and Activities use are at
 * the bottom of this file; `theme.ts` only re-exports them.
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
  /** Form pages: titles and project names, medium weight */
  heading: 'var(--font-inter), "Inter", sans-serif',
  /** Form pages: descriptions and typed text */
  body: 'var(--font-inter), "Inter", sans-serif',
  /** Form pages: field labels and buttons */
  label: 'var(--font-dm-sans), "DM Sans", sans-serif',
  /** Form titles. Load Figtree with next/font as --font-figtree. */
  title: 'var(--font-figtree), "Figtree", Roboto, sans-serif',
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

/** Form pages (forms.css). Approved December 2026: small medium-weight headings, quiet borders, compact spacing. */
export const form = {
  /** Page color behind the form card. Set it on the app's body. */
  pageBackground: "#ffffff",
  ink: "#17202b",
  soft: "#555555",
  /** Captions and helper actions under fields */
  caption: "#626873",
  line: "#e5e7eb",
  inputBorder: "#d1d5db",
  pageMax: "700px",
  /** Form heading: title and subtitle. Every form uses these. */
  titleSize: "30px",
  titleWeight: "500",
  titleColor: "#000000",
  titleLineHeight: "42px",
  titleTracking: "normal",
  subtitleSize: "17.6px",
  subtitleColor: "#111111",
  subtitleGap: "14.4px",
  headingSize: "18px",
  projectTitleSize: "19px",
  bodySize: "16px",
  labelSize: "15px",
  captionSize: "12px",
  cardRadius: "12px",
  inputRadius: "7px",
  gap: "16px",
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
  form,
} as const;

export type SunriseTokens = typeof tokens;

/* ── Tailwind scales (compatibility) ──
   Used by the Tailwind preset and the Tailwind components. Bridge, Activities and Fundraise all use these, so a
   change here changes all of them. */

export const gradient = {
  pastelOrange: "#FDB575",
  yellow: "#FBE274",
  peachRed: "#FE9D7F",
  redPeachy: "#FF7B69",
} as const;

/**
 * Multi-point mesh gradient for page backgrounds.
 * Use as a CSS background-image value, or via Tailwind `bg-sunrise-gradient`.
 */
export const sunriseGradient = [
  `radial-gradient(ellipse at 0% 0%, ${gradient.pastelOrange} 0%, transparent 55%)`,
  `radial-gradient(ellipse at 100% 0%, ${gradient.yellow} 0%, transparent 50%)`,
  `radial-gradient(ellipse at 0% 100%, ${gradient.peachRed} 0%, transparent 55%)`,
  `radial-gradient(ellipse at 5% 95%, ${gradient.redPeachy} 0%, transparent 40%)`,
].join(", ");

export const colors = {
  // Brand
  sunrise: {
    50: "#FFF9F2",
    100: "#FFF0E0",
    200: "#FFE2C0",
    300: "#FFCD93",
    400: "#FFB45D",
    500: "#FF971E", // brand orange
    600: "#D77D19",
    700: "#B36515",
    800: "#924F11",
    900: "#793E0E",
  },
  pink: {
    50: "#FDF2F8",
    100: "#FCE7F3",
    200: "#FBCFE8",
    300: "#F9A8D4",
    400: "#F472B6",
    500: "#EC4899",
    600: "#DB2777",
    700: "#BE185D",
    800: "#9D174D",
    900: "#831843",
  },
  navy: {
    50: "#F8FAFC",
    100: "#F1F5F9",
    200: "#E2E8F0",
    300: "#CBD5E1",
    400: "#94A3B8",
    500: "#64748B",
    600: "#475569",
    700: "#334155",
    800: "#1E293B",
    900: "#0F172A",
  },

  // Semantic aliases
  background: "#FFFFFF",
  foreground: "#202124",
  /** The only grey fill. Use it for loading, turned off and hover, never to decorate. */
  muted: "#F4F5F6",
  /** The only grey text. Never smaller than 14px. */
  mutedForeground: "#666A73",
  /** Cards, tables and dividers */
  border: "#E3E4E8",
  /** Anything you can type in or click */
  input: "#CDD0D6",
  /** Links, and whatever is selected. Dark enough to read on white. */
  link: brand.blue,
  /** Main action color in every app: buttons, links, focus rings */
  primary: "#1aa1ff",
  primaryHover: "#178fdb",
  primarySoft: "#EEF8FF",
  primaryForeground: "#FFFFFF",
  ring: "#1aa1ff",
  destructive: "#EF4444",
  destructiveForeground: "#FAFAFA",
  card: "#FFFFFF",
  cardForeground: "#1F1F1F",
} as const;

export const space = { 0: "0px", ...spacing } as const;

export const fontSizes = {
  xs: "0.75rem",
  sm: "0.875rem",
  base: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "1.875rem",
  "4xl": "2.25rem",
} as const;

export const fontWeights = {
  normal: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
} as const;

export const fonts = {
  sans: ['var(--font-inter, Inter)', 'Helvetica Neue', 'ui-sans-serif', 'system-ui', 'sans-serif'],
  mono: ['Fira Code', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
} as const;

export const radii = {
  none: "0px",
  sm: "0.25rem",
  md: "0.375rem",
  lg: "0.5rem",
  xl: "0.75rem",
  "2xl": "1rem",
  full: "9999px",
} as const;

export const shadows = {
  sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  DEFAULT: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
} as const;

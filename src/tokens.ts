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
 * Fonts, by role. Two families, on every site and app:
 *
 *   Inter  headings, interface, body text, numbers
 *   Sora   one lead paragraph or statement per screen (`lead`)
 *
 * Each reads the next/font variable first, then the plain name.
 * The roles under "Older names" are all Inter and stay so existing CSS keeps working.
 */
const inter = 'var(--font-inter, Inter), ui-sans-serif, system-ui, sans-serif';
const sora = 'var(--font-sora, Sora), var(--font-inter, Inter), sans-serif';
export const fontRoles = {
  /** Headings, buttons, inputs, labels, body text, numbers */
  ui: inter,
  /** The big sentence that explains a page. Never headings, buttons or small text. */
  lead: sora,
  // Older names
  text: inter,
  meta: inter,
  heading: inter,
  body: inter,
  label: inter,
  title: inter,
  display: inter,
} as const;

export const brand = {
  /** Primary dark: selected pills, outline buttons, footer */
  navy: "#10245a",
  /** Links and other blue text, focus rings, small blue circles with white text. Readable on white and light grey (4.6:1 or more). */
  blue: "#006ecf",
  /** Hovered links, and blue text on tinted backgrounds */
  blueDark: "#0058a8",
  /** Main buttons and big blue areas. White text on it is only 3.1:1, so keep that text large or bold, and never use it for blue text. */
  blueBright: "#0094ff",
  /** The edge and hover color of the main button */
  blueBrightDark: "#0082e6",
  cream: "#fff8ed",

  // The bright set: charts, icons and decoration. Too light for white text.
  sun: "#ffc800",
  orange: "#ff7a1a",
  red: "#ff3348",
  pink: "#ff64b8",
  purple: "#c07bff",
  sky: "#1fb0ff",
  cyan: "#00c8f0",
  lime: "#9be800",

  // The vivid set: labels with white text. Use bold text of 19px or more, and never darken them.
  vividBlue: "#0094ff",
  vividOrange: "#fb6400",
  vividPink: "#ff4da7",
  vividPurple: "#a855ff",
  vividGreen: "#22ab00",
} as const;

/** Circles with white initials: people, teams, schools and partners. Always show the name next to them or read it aloud. */
export const iconColors = [
  "#0094ff", "#22ab00", "#a855ff", "#ff3348", "#fb6400", "#00a39b",
  "#6c5cff", "#ff4da7", "#ee7000", "#00a86b", "#d946ef", "#00a0c8",
] as const;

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
  surface: "#f5f5f3",
  /** Dividers */
  line: "#e8e8e5",
  /** Resting button and pill borders */
  border: "#e5e5e3",
  /** Input borders */
  borderStrong: "#c9cac8",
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
  /** The explaining sentence, in Sora */
  lead: "clamp(1.0625rem, 1.4vw, 1.25rem)",
  /** Page title in Bridge and on forms */
  title: "clamp(1.75rem, 3vw, 2.25rem)",
  /** Public page titles and big section headings */
  headline: "clamp(1.75rem, 3vw, 2.25rem)",
  /** Homepage hero only */
  display: "clamp(2.25rem, 4.6vw, 3.625rem)",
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
  contentMax: "1240px",
  gutter: "24px",
  gutterPhone: "20px",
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
  foreground: "#111111",
  /** The only grey fill. Use it for loading, turned off and hover, never to decorate. */
  muted: neutral.surface,
  /** The only grey text. Never smaller than 14px. */
  mutedForeground: neutral.muted,
  /** Cards, tables and dividers */
  border: neutral.line,
  /** Anything you can type in or click */
  input: neutral.borderStrong,
  /** Links, and whatever is selected. Dark enough to read on white. */
  link: brand.blue,
  /** Main action color in every app: buttons, progress bars, icon circles. For blue text use `link`. */
  primary: brand.blueBright,
  primaryHover: brand.blueBrightDark,
  primarySoft: "#EEF8FF",
  primaryForeground: "#FFFFFF",
  ring: brand.blue,
  destructive: neutral.danger,
  destructiveForeground: "#FAFAFA",
  card: "#FFFFFF",
  cardForeground: "#111111",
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
  lead: ['var(--font-sora, Sora)', 'var(--font-inter, Inter)', 'sans-serif'],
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

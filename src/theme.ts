/**
 * Tailwind theme. Every value lives in tokens.ts; this file keeps the old import paths working.
 */
import {
  gradient,
  sunriseGradient,
  colors,
  space,
  fontSizes,
  fontWeights,
  fonts,
  radii,
  shadows,
} from "./tokens";

export { gradient, sunriseGradient, colors, space, fontSizes, fontWeights, fonts, radii, shadows };

export const theme = {
  colors,
  gradient,
  sunriseGradient,
  space,
  fontSizes,
  fontWeights,
  fonts,
  radii,
  shadows,
} as const;

export type SunriseTheme = typeof theme;

export default theme;

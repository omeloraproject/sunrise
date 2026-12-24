import { theme } from "./theme";

/**
 * Tailwind preset for Sunrise tokens.
 * Consuming apps: presets: [sunrisePreset]
 *
 * Apps should not override these colors. To change a color everywhere, change
 * it in tokens.ts. Load Inter and Sora with next/font as the CSS
 * variables --font-inter and --font-sora and put both classes on <html>.
 */
export const sunrisePreset = {
  theme: {
    extend: {
      colors: {
        sunrise: theme.colors.sunrise,
        pink: theme.colors.pink,
        navy: theme.colors.navy,
        background: theme.colors.background,
        foreground: theme.colors.foreground,
        muted: {
          DEFAULT: theme.colors.muted,
          foreground: theme.colors.mutedForeground,
        },
        border: theme.colors.border,
        input: theme.colors.input,
        link: theme.colors.link,
        ring: theme.colors.ring,
        destructive: {
          DEFAULT: theme.colors.destructive,
          foreground: theme.colors.destructiveForeground,
        },
        card: {
          DEFAULT: theme.colors.card,
          foreground: theme.colors.cardForeground,
        },
        primary: {
          DEFAULT: theme.colors.primary,
          hover: theme.colors.primaryHover,
          soft: theme.colors.primarySoft,
          foreground: theme.colors.primaryForeground,
        },
        // Older name for the same blue. Use primary in new code.
        bridge: {
          action: {
            DEFAULT: theme.colors.primary,
            hover: theme.colors.primaryHover,
            soft: theme.colors.primarySoft,
          },
        },
        secondary: {
          DEFAULT: theme.colors.pink[500],
          foreground: "#FFFFFF",
        },
        accent: {
          DEFAULT: theme.colors.navy[800],
          foreground: "#FFFFFF",
        },
      },
      spacing: theme.space,
      fontSize: theme.fontSizes,
      fontWeight: theme.fontWeights,
      fontFamily: {
        sans: [...theme.fonts.sans],
        /** Lead paragraphs only */
        lead: [...theme.fonts.lead],
        mono: [...theme.fonts.mono],
      },
      borderRadius: theme.radii,
      boxShadow: theme.shadows,
      backgroundImage: {
        "sunrise-gradient": theme.sunriseGradient,
      },
    },
  },
} as const;

export default sunrisePreset;

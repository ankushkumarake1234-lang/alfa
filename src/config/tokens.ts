export const DESIGN_TOKENS = {
  colors: {
    midnightNavy: "#0A0F1A",
    industrialRed: "#C91E25",
    metallicSilver: "#A1A9B3",
    deepBlue: "#183552",
    white: "#FFFFFF",
  },
  fonts: {
    display: "var(--font-barlow-condensed)",
    body: "var(--font-inter)",
  },
  layout: {
    maxContainerWidth: "80rem",
    headerHeight: "4.75rem",
  },
} as const;

export const COLOR_SWATCHES = [
  {
    name: "Midnight Navy",
    hex: DESIGN_TOKENS.colors.midnightNavy,
    token: "--color-midnight-navy",
    role: "Primary dark canvas & structural frame",
  },
  {
    name: "Deep Blue",
    hex: DESIGN_TOKENS.colors.deepBlue,
    token: "--color-deep-blue",
    role: "Elevated industrial surfaces & technical accents",
  },
  {
    name: "Industrial Red",
    hex: DESIGN_TOKENS.colors.industrialRed,
    token: "--color-industrial-red",
    role: "Primary CTAs, active markers & precision indicators",
  },
  {
    name: "Metallic Silver",
    hex: DESIGN_TOKENS.colors.metallicSilver,
    token: "--color-metallic-silver",
    role: "Secondary typography, hairline rules & metallic UI",
  },
  {
    name: "White",
    hex: DESIGN_TOKENS.colors.white,
    token: "--color-white",
    role: "High-contrast headlines & crisp foreground elements",
  },
] as const;

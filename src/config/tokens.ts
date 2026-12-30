export const DESIGN_TOKENS = {
  colors: {
    industrialNavy: "#10263D",
    midnightBlack: "#0A101C",
    deepSteelBlue: "#1B3045",
    metallicGrey: "#F0F3F6",
    pureWhite: "#FFFFFF",
    engineeringRed: "#D21F2B",
    darkHeading: "#10263D",
    lightBody: "#C5CBD3",
    darkBody: "#526071",
    whatsappGreen: "#25D366",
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
    name: "Industrial Navy",
    hex: DESIGN_TOKENS.colors.industrialNavy,
    token: "--color-industrial-navy",
    role: "Navbar, footer & primary dark heading text",
  },
  {
    name: "Midnight Black",
    hex: DESIGN_TOKENS.colors.midnightBlack,
    token: "--color-midnight-black",
    role: "Hero & 3D Manufacturing Journey canvas",
  },
  {
    name: "Deep Steel Blue",
    hex: DESIGN_TOKENS.colors.deepSteelBlue,
    token: "--color-deep-steel",
    role: "Infrastructure band & elevated dark surfaces",
  },
  {
    name: "Metallic Grey",
    hex: DESIGN_TOKENS.colors.metallicGrey,
    token: "--color-metallic-grey",
    role: "Services, Why Choose Us & Gallery band backgrounds",
  },
  {
    name: "Engineering Red",
    hex: DESIGN_TOKENS.colors.engineeringRed,
    token: "--color-engineering-red",
    role: "CTAs, active indicators & Quote banner",
  },
] as const;

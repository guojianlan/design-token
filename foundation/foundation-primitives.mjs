/**
 * Executable mirror of the design-system foundation.
 *
 * The markdown documents in `./foundation/*.md` remain the explanation layer.
 * This file exists so code, validation, and future Figma sync steps can
 * consume the same normalized foundation contract.
 */

export const foundationMeta = {
  version: "2026-04-04.1",
  title: "Foundation Primitives Contract",
  intent: [
    "Provide a machine-readable mirror of the documented foundation.",
    "Give semantic tokens and component recipes a stable base to reference.",
    "Reduce future dependence on token.json as the long-term mother file.",
  ],
  sources: [
    "./README.md",
    "./color.md",
    "./space-and-size.md",
    "./typography.md",
    "./layout.md",
    "./effects.md",
  ],
};

export const foundationPrimitives = {
  color: {
    ramps: {
      neutral: ["gray", "whiteAlpha", "blackAlpha"],
      accent: ["blue", "cyan", "teal", "green", "yellow", "orange", "red", "pink", "purple", "purpleBlue"],
    },
    brandSeeds: {
      primary: "#00BFF6",
      secondary: "#4263EB",
    },
    feedbackRampMap: {
      info: "blue",
      success: "green",
      warning: "orange",
      danger: "red",
    },
  },
  space: {
    "0": 0,
    "0_5": 2,
    "1": 4,
    "1_5": 6,
    "2": 8,
    "2_5": 10,
    "3": 12,
    "3_5": 14,
    "4": 16,
    "4_5": 18,
    "5": 20,
    "6": 24,
    "8": 32,
    "10": 40,
    "12": 48,
    "16": 64,
    "20": 80,
    "24": 96,
    "32": 128,
    "40": 160,
    "48": 192,
  },
  size: {
    icon: {
      xs: 12,
      sm: 16,
      md: 20,
      lg: 24,
    },
    control: {
      xs: 28,
      sm: 32,
      md: 40,
      lg: 48,
    },
    content: {
      compact: 224,
      standard: 320,
      feature: 512,
      stage: 768,
      canvas: 1024,
      shell: 1280,
      wide: 1440,
    },
  },
  radii: {
    sm: 4,
    md: 6,
    lg: 8,
    xl: 10,
    "2xl": 12,
    "3xl": 16,
    "3_5xl": 20,
    full: 9999,
  },
  borderWidths: {
    xs: 0.5,
    sm: 1,
    md: 2,
    lg: 4,
    xl: 6,
  },
  typography: {
    fonts: {
      body: "Figtree, Open Sans, sans-serif",
      heading: "Poppins, Figtree, sans-serif",
      display: "\"Source Serif 4\", serif",
      mono: "\"SFMono-Regular\", Consolas, monospace",
    },
    weights: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 20,
      "2xl": 24,
      "3xl": 30,
      "4xl": 36,
      "5xl": 48,
      "6xl": 60,
      "7xl": 72,
    },
    lineHeights: {
      xs: 16,
      sm: 20,
      md: 24,
      lg: 28,
      xl: 30,
      "2xl": 32,
      "3xl": 38,
      "4xl": 44,
      "5xl": 56,
      "6xl": 72,
      "7xl": 92,
    },
    letterSpacings: {
      tighter: "-0.03em",
      tight: "-0.015em",
      normal: "0",
      wide: "0.02em",
      wider: "0.04em",
      widest: "0.08em",
    },
    roles: {
      body: {
        sm: {
          fontFamily: "foundation.typography.fonts.body",
          fontWeight: "foundation.typography.weights.regular",
          fontSize: "foundation.typography.sizes.sm",
          lineHeight: "foundation.typography.lineHeights.sm",
        },
        md: {
          fontFamily: "foundation.typography.fonts.body",
          fontWeight: "foundation.typography.weights.regular",
          fontSize: "foundation.typography.sizes.md",
          lineHeight: "foundation.typography.lineHeights.md",
        },
        lg: {
          fontFamily: "foundation.typography.fonts.body",
          fontWeight: "foundation.typography.weights.regular",
          fontSize: "foundation.typography.sizes.lg",
          lineHeight: "foundation.typography.lineHeights.lg",
        },
      },
      label: {
        xs: {
          fontFamily: "foundation.typography.fonts.body",
          fontWeight: "foundation.typography.weights.medium",
          fontSize: "foundation.typography.sizes.xs",
          lineHeight: "foundation.typography.lineHeights.xs",
          letterSpacing: "foundation.typography.letterSpacings.wide",
        },
        sm: {
          fontFamily: "foundation.typography.fonts.body",
          fontWeight: "foundation.typography.weights.medium",
          fontSize: "foundation.typography.sizes.sm",
          lineHeight: "foundation.typography.lineHeights.sm",
        },
        md: {
          fontFamily: "foundation.typography.fonts.body",
          fontWeight: "foundation.typography.weights.medium",
          fontSize: "foundation.typography.sizes.md",
          lineHeight: "foundation.typography.lineHeights.md",
        },
      },
      title: {
        sm: {
          fontFamily: "foundation.typography.fonts.heading",
          fontWeight: "foundation.typography.weights.semibold",
          fontSize: "foundation.typography.sizes.lg",
          lineHeight: "foundation.typography.lineHeights.lg",
        },
        md: {
          fontFamily: "foundation.typography.fonts.heading",
          fontWeight: "foundation.typography.weights.semibold",
          fontSize: "foundation.typography.sizes.xl",
          lineHeight: "foundation.typography.lineHeights.xl",
        },
        lg: {
          fontFamily: "foundation.typography.fonts.heading",
          fontWeight: "foundation.typography.weights.bold",
          fontSize: "foundation.typography.sizes.2xl",
          lineHeight: "foundation.typography.lineHeights.2xl",
        },
        hero: {
          fontFamily: "foundation.typography.fonts.display",
          fontWeight: "foundation.typography.weights.bold",
          fontSize: "foundation.typography.sizes.6xl",
          lineHeight: "foundation.typography.lineHeights.6xl",
          letterSpacing: "foundation.typography.letterSpacings.tight",
        },
      },
    },
  },
  layout: {
    breakpoints: {
      md: 768,
      xl: 1280,
      "2xl": 1536,
    },
    containers: {
      prose: 996,
      content: 1376,
      shell: 1536,
    },
    padding: {
      mobileX: "foundation.space.6",
      desktopX: "foundation.space.12",
      sectionY: "foundation.space.16",
    },
    viewportHeights: {
      sm: "30vh",
      md: "50vh",
      lg: "80vh",
      xl: "95vh",
      full: "100vh",
    },
  },
  effects: {
    shadows: {
      none: "none",
      xs: "shadow-xs",
      sm: "shadow-sm",
      md: "shadow-md",
      lg: "shadow-lg",
      xl: "shadow-xl",
      "2xl": "shadow-2xl",
      inner: "shadow-inner",
      inset: "shadow-inset",
    },
    focusRingWidths: {
      sm: 2,
      md: 3,
    },
    opacity: {
      "1_0": 1,
      "0_9": 0.9,
      "0_8": 0.8,
      "0_7": 0.7,
      "0_6": 0.6,
      "0_4": 0.4,
      "0_2": 0.2,
    },
    gradients: {
      brand: "gradientBrand",
      blueToPink: "gradientBlueToPink",
      blueToPurple: "gradientBlueToPurple",
    },
  },
};

const buildPathRegistry = (node, prefix = "foundation", acc = new Set()) => {
  acc.add(prefix);

  if (!node || typeof node !== "object" || Array.isArray(node)) {
    return acc;
  }

  for (const [key, value] of Object.entries(node)) {
    buildPathRegistry(value, `${prefix}.${key}`, acc);
  }

  return acc;
};

export const foundationTokenRegistry = [...buildPathRegistry(foundationPrimitives)];

export const hasFoundationToken = (path) => foundationTokenRegistry.includes(path);

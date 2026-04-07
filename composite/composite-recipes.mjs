/**
 * Composite recipe layer.
 *
 * Composite recipes sit between low-level components and page blocks.
 * They represent stable, reusable combinations such as Header, Footer,
 * Hero, FAQAccordion, and CTASection.
 */

const foundation = (path) => `foundation.${path}`;
const semantic = (path) => `semantic.${path}`;
const component = (name) => `component.${name}`;

export const compositeMetadata = {
  version: "2026-04-05.1",
  title: "Composite Recipes",
  purpose: [
    "Represent stable groups of components that recur across many pages.",
    "Keep page blocks from re-describing the same Header, Footer, or CTA structure repeatedly.",
    "Create a clean bridge from design-system components to page-level business blocks.",
  ],
  principles: [
    "Stable cross-page structures should become composites before they become page blocks.",
    "Composites can have variants, density modes, and type switches.",
    "Not every business narrative section should become a composite immediately.",
  ],
};

export const compositeRecipes = {
  Header: {
    description: "Top-of-page navigation shell for marketing, docs, or application contexts.",
    uses: [component("Button")],
    variants: {
      "marketing/default": {
        surface: {
          bg: semantic("bg"),
          borderColor: semantic("border.subtle"),
        },
        layout: {
          maxWidth: foundation("layout.containers.shell"),
          paddingInline: foundation("layout.padding.desktopX"),
          minHeight: foundation("size.control.lg"),
        },
      },
      "marketing/transparent": {
        surface: {
          bg: "transparent",
          borderColor: "transparent",
        },
        layout: {
          maxWidth: foundation("layout.containers.shell"),
          paddingInline: foundation("layout.padding.desktopX"),
          minHeight: foundation("size.control.lg"),
        },
      },
      docs: {
        surface: {
          bg: semantic("bg.panel"),
          borderColor: semantic("border.subtle"),
        },
        layout: {
          maxWidth: foundation("layout.containers.shell"),
          paddingInline: foundation("layout.padding.desktopX"),
          minHeight: foundation("size.control.lg"),
        },
      },
    },
  },
  Footer: {
    description: "Full-bleed footer shell whose background spans the viewport while content respects container width.",
    uses: [component("Button")],
    variants: {
      simple: {
        surface: {
          bg: semantic("bg.subtle"),
          borderColor: semantic("border.subtle"),
        },
        content: {
          maxWidth: foundation("layout.containers.shell"),
          titleColor: semantic("fg"),
          bodyColor: semantic("fg.muted"),
        },
      },
      "multi-column": {
        surface: {
          bg: semantic("bg.subtle"),
          borderColor: semantic("border.subtle"),
        },
        content: {
          maxWidth: foundation("layout.containers.shell"),
          titleColor: semantic("fg"),
          bodyColor: semantic("fg.muted"),
        },
      },
      "legal-heavy": {
        surface: {
          bg: semantic("bg.panel"),
          borderColor: semantic("border.subtle"),
        },
        content: {
          maxWidth: foundation("layout.containers.shell"),
          titleColor: semantic("fg"),
          bodyColor: semantic("fg.muted"),
        },
      },
    },
  },
  Hero: {
    description: "High-level hero composition for headline, supporting body, CTAs, and a visual proof area.",
    uses: [component("Button"), component("Card"), component("Dialog")],
    variants: {
      "marketing/default": {
        surface: {
          bg: semantic("bg.panel"),
          borderColor: semantic("border.subtle"),
        },
        content: {
          titleStyle: foundation("typography.roles.title.hero"),
          bodyStyle: foundation("typography.roles.body.lg"),
          accentBg: semantic("primary.subtle"),
          accentFg: semantic("primary.fg"),
        },
      },
      "marketing/editorial": {
        surface: {
          bg: semantic("bg"),
          borderColor: semantic("border.subtle"),
        },
        content: {
          titleStyle: foundation("typography.roles.title.hero"),
          bodyStyle: foundation("typography.roles.body.lg"),
          accentBg: semantic("secondary.subtle"),
          accentFg: semantic("secondary.fg"),
        },
      },
    },
  },
  LogoCloud: {
    description: "Lightweight trust composite for customer logos, compliance chips, or adoption metrics.",
    uses: [component("Card")],
    variants: {
      standard: {
        surface: {
          bg: semantic("bg"),
          borderColor: semantic("border.subtle"),
        },
        content: {
          titleColor: semantic("fg.muted"),
          chipBg: semantic("bg.panel"),
        },
      },
    },
  },
  FeatureCardGrid: {
    description: "Feature explanation composite built from repeated cards and optional CTA links.",
    uses: [component("Card"), component("Button")],
    variants: {
      standard: {
        surface: {
          bg: semantic("bg.subtle"),
          cardBg: semantic("bg.panel"),
          borderColor: semantic("border.subtle"),
        },
        content: {
          titleColor: semantic("fg"),
          bodyColor: semantic("fg.muted"),
          accentBg: semantic("primary.subtle"),
        },
      },
      compact: {
        surface: {
          bg: semantic("bg"),
          cardBg: semantic("bg.panel"),
          borderColor: semantic("border.subtle"),
        },
        content: {
          titleColor: semantic("fg"),
          bodyColor: semantic("fg.muted"),
          accentBg: semantic("secondary.subtle"),
        },
      },
    },
  },
  FAQAccordion: {
    description: "FAQ composite using repeated disclosure rows or accordion cards.",
    uses: [component("Card"), component("Button")],
    variants: {
      standard: {
        surface: {
          bg: semantic("bg"),
          rowBg: semantic("bg.panel"),
          borderColor: semantic("border.subtle"),
        },
        content: {
          questionColor: semantic("fg"),
          answerColor: semantic("fg.muted"),
        },
      },
    },
  },
  CTASection: {
    description: "Closing CTA composite that focuses attention on one primary action and one supporting action.",
    uses: [component("Button"), component("Card")],
    variants: {
      emphasized: {
        surface: {
          bg: semantic("primary.subtle"),
          borderColor: semantic("border.subtle"),
        },
        content: {
          titleColor: semantic("primary.fg"),
          bodyColor: semantic("primary.fg"),
        },
      },
      neutral: {
        surface: {
          bg: semantic("bg.panel"),
          borderColor: semantic("border.subtle"),
        },
        content: {
          titleColor: semantic("fg"),
          bodyColor: semantic("fg.muted"),
        },
      },
    },
  },
};

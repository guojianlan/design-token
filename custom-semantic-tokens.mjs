/**
 * Chakra UI v3 compatible semantic color foundation.
 *
 * This file is the machine-readable source of truth for:
 * - token values
 * - Figma collection generation
 * - display grouping metadata
 *
 * Human-readable architecture, Chakra compatibility rules, and MCP workflow
 * guidance now live in `./custom-semantic-tokens.md`.
 */

const semanticToken = (description, light, dark) => ({
  description,
  value: {
    _light: light,
    _dark: dark,
  },
});

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const normalizeHex = (hex) => {
  const raw = String(hex).trim().replace(/^#/, "");
  if (raw.length === 3) {
    return `#${raw.split("").map((part) => `${part}${part}`).join("")}`.toUpperCase();
  }

  if (raw.length !== 6) {
    throw new Error(`Invalid hex color: ${hex}`);
  }

  return `#${raw}`.toUpperCase();
};

const hexToRgb = (hex) => {
  const normalized = normalizeHex(hex).slice(1);
  const value = Number.parseInt(normalized, 16);

  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
};

const rgbToHex = ({ r, g, b }) =>
  `#${[r, g, b]
    .map((channel) => clamp(Math.round(channel), 0, 255).toString(16).padStart(2, "0"))
    .join("")}`.toUpperCase();

const mixHex = (sourceHex, targetHex, ratio) => {
  const source = hexToRgb(sourceHex);
  const target = hexToRgb(targetHex);
  const amount = clamp(ratio, 0, 1);

  return rgbToHex({
    r: source.r + (target.r - source.r) * amount,
    g: source.g + (target.g - source.g) * amount,
    b: source.b + (target.b - source.b) * amount,
  });
};

const relativeLuminance = (hex) => {
  const { r, g, b } = hexToRgb(hex);
  const channels = [r, g, b].map((value) => {
    const normalized = value / 255;
    return normalized <= 0.03928
      ? normalized / 12.92
      : ((normalized + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
};

const readableTextColor = (hex) =>
  relativeLuminance(hex) > 0.42 ? "#111111" : "#FFFFFF";

export const paletteGenerationRecipe = {
  50: { mix: "#FFFFFF", amount: 0.92 },
  100: { mix: "#FFFFFF", amount: 0.84 },
  200: { mix: "#FFFFFF", amount: 0.72 },
  300: { mix: "#FFFFFF", amount: 0.58 },
  400: { mix: "#FFFFFF", amount: 0.36 },
  500: { mix: "#FFFFFF", amount: 0.18 },
  600: { mix: null, amount: 0 },
  700: { mix: "#000000", amount: 0.16 },
  800: { mix: "#000000", amount: 0.3 },
  900: { mix: "#000000", amount: 0.48 },
  950: { mix: "#000000", amount: 0.64 },
};

export const generateColorScaleFromSeed = (
  seedHex,
  recipe = paletteGenerationRecipe,
) => {
  const seed = normalizeHex(seedHex);

  return Object.fromEntries(
    Object.entries(recipe).map(([tone, config]) => {
      if (!config.mix) {
        return [tone, seed];
      }

      return [tone, mixHex(seed, config.mix, config.amount)];
    }),
  );
};

export const createSemanticPaletteFromScale = (name, scale) => ({
  solid: semanticToken(
    `${name} brand solid fill for colorPalette-based components.`,
    scale[600],
    scale[500],
  ),
  contrast: semanticToken(
    `Foreground on ${name} solid fills.`,
    readableTextColor(scale[600]),
    readableTextColor(scale[500]),
  ),
  fg: semanticToken(
    `${name} colored foreground for links and accents.`,
    scale[700],
    scale[300],
  ),
  subtle: semanticToken(
    `Light ${name} surface used by subtle variants.`,
    scale[100],
    scale[900],
  ),
  muted: semanticToken(
    `Muted ${name} surface for quiet emphasis.`,
    scale[200],
    scale[800],
  ),
  emphasized: semanticToken(
    `Emphasized ${name} surface for medium emphasis.`,
    scale[300],
    scale[700],
  ),
  focusRing: semanticToken(
    `${name} focus ring color.`,
    scale[500],
    scale[500],
  ),
  border: semanticToken(
    `${name} border and outline color for palette-aware recipes.`,
    scale[500],
    scale[400],
  ),
});

export const brandPaletteSeedStrategy = {
  anchorTone: "600",
  recommendation:
    "Treat the seed color as the palette anchor. In our semantic system the recommended anchor is tone 600, then derive the rest of the palette from that seed.",
  examples: {
    primary: "#00BFF6",
    secondary: "#4263EB",
  },
};

export const generatedBrandPaletteExamples = Object.fromEntries(
  Object.entries(brandPaletteSeedStrategy.examples).map(([name, seed]) => [
    name,
    {
      seed,
      scale: generateColorScaleFromSeed(seed),
      semantic: createSemanticPaletteFromScale(name, generateColorScaleFromSeed(seed)),
    },
  ]),
);

export const tokenArchitecture = {
  version: "2026-04-04.2",
  title: "Chakra UI v3 Compatible Semantic Color Foundation",
  boundaryModel: {
    semanticLayer:
      "Library-agnostic UI meaning that should remain reusable above any one component library.",
    chakraCompatibilityLayer:
      "Chakra-oriented palette and recipe compatibility bridge that describes how Chakra consumes semantic meaning.",
  },
  goals: [
    "Keep the foundation layer generic enough for system-wide reuse.",
    "Stay compatible with Chakra UI v3 component recipes and colorPalette usage.",
    "Let brand and feedback palettes be remapped without redesigning every component.",
    "Avoid placing component-specific tokens in the root semantic layer.",
    "Make brand palettes derivable from a single seed color whenever possible.",
  ],
  conclusions: [
    "`focusRing` should stay semantic because it describes an interaction state, not a component.",
    "`bg/card` should not live in the root foundation layer; cards should consume shared surface semantics such as `bg.panel`.",
    "The root semantic layer should mirror Chakra naming where possible: `bg`, `fg`, and `border`.",
    "Palette groups should remain available for Chakra's `colorPalette` workflow.",
    "`secondary` is a brand palette role, not the same thing as secondary body text. Subtitle and helper text should still resolve through `fg.muted` or `fg.subtle`.",
  ],
  namingConventions: {
    foundation: {
      bg: ["bg", "bg.subtle", "bg.muted", "bg.emphasized", "bg.inverted", "bg.panel"],
      fg: ["fg", "fg.muted", "fg.subtle", "fg.inverted", "fg.error", "fg.warning", "fg.success", "fg.info"],
      border: ["border", "border.subtle", "border.muted", "border.emphasized", "border.inverted", "border.error", "border.warning", "border.success", "border.info"],
    },
    palettes: {
      groups: ["primary", "secondary", "info", "success", "warning", "danger"],
      slots: ["solid", "contrast", "fg", "subtle", "muted", "emphasized", "focusRing", "border"],
    },
  },
  migration: {
    "text": "fg",
    "text.secondary": "fg.muted",
    "text.tertiary": "fg.subtle",
    "text.inverse": "fg.inverted",
    "text.brand": "primary.fg",
    "text.disabled": "fg.subtle",
    "bg.surface": "bg.panel",
    "border.strong": "border.emphasized",
    "border.focus": "primary.focusRing",
  },
  implementationNotes: [
    "Foundation semantics are for shared UI roles, not component recipes.",
    "When a component needs a stable custom mapping, define it in the component layer later instead of expanding the root semantic layer immediately.",
    "Palette tokens stay close to Chakra defaults so built-in recipes and colorPalette-based components are easier to align with.",
    "For brand color work, prefer changing a seed color and regenerating the palette group instead of manually editing every palette slot.",
  ],
};

const scopePresets = {
  bg: ["FRAME_FILL", "SHAPE_FILL", "EFFECT_COLOR"],
  fg: ["TEXT_FILL", "STROKE_COLOR", "EFFECT_COLOR"],
  border: ["STROKE_COLOR"],
  primary: ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL", "STROKE_COLOR", "EFFECT_COLOR"],
  secondary: ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL", "STROKE_COLOR", "EFFECT_COLOR"],
  info: ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL", "STROKE_COLOR", "EFFECT_COLOR"],
  success: ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL", "STROKE_COLOR", "EFFECT_COLOR"],
  warning: ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL", "STROKE_COLOR", "EFFECT_COLOR"],
  danger: ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL", "STROKE_COLOR", "EFFECT_COLOR"],
};

const palette = (group, tone) => `{colors.${group}.${tone}}`;
const secondaryScale = generateColorScaleFromSeed(
  brandPaletteSeedStrategy.examples.secondary,
);

export const semanticColorBlueprint = {
  bg: {
    DEFAULT: semanticToken(
      "Default application canvas background.",
      "{colors.white}",
      "{colors.black}",
    ),
    subtle: semanticToken(
      "Low-emphasis surface for shells and large neutral areas.",
      "{colors.gray.50}",
      "{colors.gray.950}",
    ),
    muted: semanticToken(
      "Muted neutral surface for grouped content.",
      "{colors.gray.100}",
      "{colors.gray.900}",
    ),
    emphasized: semanticToken(
      "Higher-emphasis neutral surface.",
      "{colors.gray.200}",
      "{colors.gray.800}",
    ),
    inverted: semanticToken(
      "Inverse background used behind light foreground content.",
      "{colors.black}",
      "{colors.white}",
    ),
    panel: semanticToken(
      "Panel, popover, modal, and card-like surface token.",
      "{colors.white}",
      "{colors.gray.950}",
    ),
  },
  fg: {
    DEFAULT: semanticToken(
      "Default foreground for body text and primary icons.",
      "{colors.black}",
      "{colors.gray.50}",
    ),
    muted: semanticToken(
      "Muted foreground for secondary text and helper content.",
      "{colors.gray.600}",
      "{colors.gray.400}",
    ),
    subtle: semanticToken(
      "Subtle foreground for placeholders and low-emphasis metadata.",
      "{colors.gray.400}",
      "{colors.gray.500}",
    ),
    inverted: semanticToken(
      "Foreground used on inverse or solid dark surfaces.",
      "{colors.gray.50}",
      "{colors.black}",
    ),
    error: semanticToken(
      "Error foreground for destructive messaging.",
      "{colors.red.700}",
      "{colors.red.300}",
    ),
    warning: semanticToken(
      "Warning foreground for caution messaging.",
      "{colors.orange.700}",
      "{colors.orange.300}",
    ),
    success: semanticToken(
      "Success foreground for positive messaging.",
      "{colors.green.700}",
      "{colors.green.300}",
    ),
    info: semanticToken(
      "Informational foreground for neutral messaging.",
      "{colors.blue.700}",
      "{colors.blue.300}",
    ),
  },
  border: {
    DEFAULT: semanticToken(
      "Default border and divider color.",
      "{colors.gray.200}",
      "{colors.gray.800}",
    ),
    subtle: semanticToken(
      "Quiet border for low-emphasis separation.",
      "{colors.gray.50}",
      "{colors.gray.950}",
    ),
    muted: semanticToken(
      "Muted border for input chrome and passive outlines.",
      "{colors.gray.100}",
      "{colors.gray.900}",
    ),
    emphasized: semanticToken(
      "Higher-emphasis border for stronger separation.",
      "{colors.gray.300}",
      "{colors.gray.700}",
    ),
    inverted: semanticToken(
      "Border shown on inverse surfaces.",
      "{colors.gray.800}",
      "{colors.gray.200}",
    ),
    error: semanticToken(
      "Error border for destructive states.",
      "{colors.red.500}",
      "{colors.red.400}",
    ),
    warning: semanticToken(
      "Warning border for caution states.",
      "{colors.orange.500}",
      "{colors.orange.400}",
    ),
    success: semanticToken(
      "Success border for positive states.",
      "{colors.green.500}",
      "{colors.green.400}",
    ),
    info: semanticToken(
      "Info border for informational states.",
      "{colors.blue.500}",
      "{colors.blue.400}",
    ),
  },
  primary: {
    solid: semanticToken(
      "Primary brand solid fill for colorPalette-based components.",
      palette("blue", "600"),
      palette("blue", "500"),
    ),
    contrast: semanticToken(
      "Foreground on primary solid fills.",
      "{colors.white}",
      "{colors.white}",
    ),
    fg: semanticToken(
      "Primary-colored foreground for links and accents.",
      palette("blue", "700"),
      palette("blue", "300"),
    ),
    subtle: semanticToken(
      "Light primary surface used by subtle variants.",
      palette("blue", "100"),
      palette("blue", "900"),
    ),
    muted: semanticToken(
      "Muted primary surface for quiet emphasis.",
      palette("blue", "200"),
      palette("blue", "800"),
    ),
    emphasized: semanticToken(
      "Emphasized primary surface for medium emphasis.",
      palette("blue", "300"),
      palette("blue", "700"),
    ),
    focusRing: semanticToken(
      "Primary focus ring color.",
      palette("blue", "500"),
      palette("blue", "500"),
    ),
    border: semanticToken(
      "Primary border and outline color for palette-aware recipes.",
      palette("blue", "500"),
      palette("blue", "400"),
    ),
  },
  secondary: createSemanticPaletteFromScale("secondary", secondaryScale),
  info: {
    solid: semanticToken(
      "Informational solid fill for colorPalette-based components.",
      palette("blue", "600"),
      palette("blue", "600"),
    ),
    contrast: semanticToken(
      "Foreground on info solid fills.",
      "{colors.white}",
      "{colors.white}",
    ),
    fg: semanticToken(
      "Informational foreground color.",
      palette("blue", "700"),
      palette("blue", "300"),
    ),
    subtle: semanticToken(
      "Light info surface used by subtle variants.",
      palette("blue", "100"),
      palette("blue", "900"),
    ),
    muted: semanticToken(
      "Muted info surface for quiet emphasis.",
      palette("blue", "200"),
      palette("blue", "800"),
    ),
    emphasized: semanticToken(
      "Emphasized info surface for medium emphasis.",
      palette("blue", "300"),
      palette("blue", "700"),
    ),
    focusRing: semanticToken(
      "Info focus ring color.",
      palette("blue", "500"),
      palette("blue", "500"),
    ),
    border: semanticToken(
      "Info border and outline color for palette-aware recipes.",
      palette("blue", "500"),
      palette("blue", "400"),
    ),
  },
  success: {
    solid: semanticToken(
      "Success solid fill for colorPalette-based components.",
      palette("green", "600"),
      palette("green", "600"),
    ),
    contrast: semanticToken(
      "Foreground on success solid fills.",
      "{colors.white}",
      "{colors.white}",
    ),
    fg: semanticToken(
      "Success foreground color.",
      palette("green", "700"),
      palette("green", "300"),
    ),
    subtle: semanticToken(
      "Light success surface used by subtle variants.",
      palette("green", "100"),
      palette("green", "900"),
    ),
    muted: semanticToken(
      "Muted success surface for quiet emphasis.",
      palette("green", "200"),
      palette("green", "800"),
    ),
    emphasized: semanticToken(
      "Emphasized success surface for medium emphasis.",
      palette("green", "300"),
      palette("green", "700"),
    ),
    focusRing: semanticToken(
      "Success focus ring color.",
      palette("green", "500"),
      palette("green", "500"),
    ),
    border: semanticToken(
      "Success border and outline color for palette-aware recipes.",
      palette("green", "500"),
      palette("green", "400"),
    ),
  },
  warning: {
    solid: semanticToken(
      "Warning solid fill for colorPalette-based components.",
      palette("orange", "600"),
      palette("orange", "500"),
    ),
    contrast: semanticToken(
      "Foreground on warning solid fills.",
      "{colors.white}",
      "{colors.black}",
    ),
    fg: semanticToken(
      "Warning foreground color.",
      palette("orange", "700"),
      palette("orange", "300"),
    ),
    subtle: semanticToken(
      "Light warning surface used by subtle variants.",
      palette("orange", "100"),
      palette("orange", "900"),
    ),
    muted: semanticToken(
      "Muted warning surface for quiet emphasis.",
      palette("orange", "200"),
      palette("orange", "800"),
    ),
    emphasized: semanticToken(
      "Emphasized warning surface for medium emphasis.",
      palette("orange", "300"),
      palette("orange", "700"),
    ),
    focusRing: semanticToken(
      "Warning focus ring color.",
      palette("orange", "500"),
      palette("orange", "500"),
    ),
    border: semanticToken(
      "Warning border and outline color for palette-aware recipes.",
      palette("orange", "500"),
      palette("orange", "400"),
    ),
  },
  danger: {
    solid: semanticToken(
      "Danger solid fill for colorPalette-based components.",
      palette("red", "600"),
      palette("red", "600"),
    ),
    contrast: semanticToken(
      "Foreground on danger solid fills.",
      "{colors.white}",
      "{colors.white}",
    ),
    fg: semanticToken(
      "Danger foreground color.",
      palette("red", "700"),
      palette("red", "300"),
    ),
    subtle: semanticToken(
      "Light danger surface used by subtle variants.",
      palette("red", "100"),
      palette("red", "900"),
    ),
    muted: semanticToken(
      "Muted danger surface for quiet emphasis.",
      palette("red", "200"),
      palette("red", "800"),
    ),
    emphasized: semanticToken(
      "Emphasized danger surface for medium emphasis.",
      palette("red", "300"),
      palette("red", "700"),
    ),
    focusRing: semanticToken(
      "Danger focus ring color.",
      palette("red", "500"),
      palette("red", "500"),
    ),
    border: semanticToken(
      "Danger border and outline color for palette-aware recipes.",
      palette("red", "500"),
      palette("red", "400"),
    ),
  },
};

export const chakraSemanticTokens = {
  colors: semanticColorBlueprint,
};

export const figmaDisplaySections = [
  {
    title: "Background",
    tokens: ["bg", "bg/subtle", "bg/muted", "bg/emphasized", "bg/inverted", "bg/panel"],
  },
  {
    title: "Border",
    tokens: ["border", "border/subtle", "border/muted", "border/emphasized", "border/inverted", "border/error", "border/warning", "border/success", "border/info"],
  },
  {
    title: "Foreground",
    tokens: ["fg", "fg/muted", "fg/subtle", "fg/inverted", "fg/error", "fg/warning", "fg/success", "fg/info"],
  },
  {
    title: "Primary",
    tokens: ["primary/solid", "primary/contrast", "primary/fg", "primary/subtle", "primary/muted", "primary/emphasized", "primary/border", "primary/focusRing"],
  },
  {
    title: "Secondary",
    tokens: ["secondary/solid", "secondary/contrast", "secondary/fg", "secondary/subtle", "secondary/muted", "secondary/emphasized", "secondary/border", "secondary/focusRing"],
  },
  {
    title: "Info",
    tokens: ["info/solid", "info/contrast", "info/fg", "info/subtle", "info/muted", "info/emphasized", "info/border", "info/focusRing"],
  },
  {
    title: "Success",
    tokens: ["success/solid", "success/contrast", "success/fg", "success/subtle", "success/muted", "success/emphasized", "success/border", "success/focusRing"],
  },
  {
    title: "Warning",
    tokens: ["warning/solid", "warning/contrast", "warning/fg", "warning/subtle", "warning/muted", "warning/emphasized", "warning/border", "warning/focusRing"],
  },
  {
    title: "Danger",
    tokens: ["danger/solid", "danger/contrast", "danger/fg", "danger/subtle", "danger/muted", "danger/emphasized", "danger/border", "danger/focusRing"],
  },
];

const isLeafToken = (value) =>
  Boolean(value) &&
  typeof value === "object" &&
  "value" in value &&
  typeof value.value === "object";

const flattenTokenTree = (tree, prefix = []) => {
  const items = [];

  for (const [key, value] of Object.entries(tree)) {
    const nextPrefix = key === "DEFAULT" ? prefix : [...prefix, key];

    if (isLeafToken(value)) {
      items.push({
        name: nextPrefix.join("/"),
        description: value.description,
        light: value.value._light,
        dark: value.value._dark,
        scopes: scopePresets[prefix[0]] ?? ["ALL_SCOPES"],
      });
      continue;
    }

    items.push(...flattenTokenTree(value, nextPrefix));
  }

  return items;
};

export const figmaCollectionBlueprint = {
  name: "Color/Custom Semantic Tokens",
  modes: ["Custom/light", "Custom/dark"],
  variables: flattenTokenTree(semanticColorBlueprint),
};

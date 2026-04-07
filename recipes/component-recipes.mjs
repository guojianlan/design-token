/**
 * Component recipe layer.
 *
 * This file maps component behavior to the semantic layer and foundation
 * primitives so design, code, and future automation can reference the same
 * contract instead of ad-hoc visual decisions.
 */

const foundation = (path) => `foundation.${path}`;
const semantic = (path) => `semantic.${path}`;
const colorPalette = (slot) => `semantic.colorPalette.${slot}`;

export const recipeMetadata = {
  version: "2026-04-06.2",
  title: "Initial Component Recipe Contract",
  currentRole:
    "This file currently combines a reusable component contract with Chakra UI v3-oriented implementation mapping.",
  principles: [
    "Components should consume semantic tokens before they consume raw ramps.",
    "Palette-aware components should stay compatible with Chakra UI v3 colorPalette.",
    "Component-only decisions belong here, not in the root semantic token layer.",
  ],
  boundaryNotes: [
    "Foundation and semantic layers should stay reusable above any one UI library.",
    "This file is currently Chakra-first, not Chakra-only.",
    "If multiple target libraries become active, split reusable component contracts from library adapters.",
  ],
  requiredSections: [
    "status",
    "description",
    "colorStrategy",
    "chakraModel",
    "slots",
    "sizes",
    "variants",
    "states",
    "implementationNotes",
  ],
  supportedStatuses: ["planned", "in_progress", "usable", "done"],
  priority0Components: [
    "Textarea",
    "Select",
    "Checkbox",
    "RadioGroup",
    "Switch",
    "Badge",
    "Tabs",
    "Accordion",
  ],
  supportedColorPaletteSlots: [
    "solid",
    "contrast",
    "fg",
    "subtle",
    "muted",
    "emphasized",
    "border",
    "focusRing",
  ],
};

export const componentRecipes = {
  Button: {
    status: "usable",
    description: "Primary action control that should remain palette-aware.",
    colorStrategy: "palette",
    chakraModel: {
      component: "Button",
      kind: "recipe",
      paletteAware: true,
    },
    slots: ["root", "label", "icon"],
    sizes: {
      sm: {
        minHeight: foundation("size.control.sm"),
        paddingInline: foundation("space.3"),
        gap: foundation("space.1_5"),
        radius: foundation("radii.md"),
        textStyle: foundation("typography.roles.label.sm"),
      },
      md: {
        minHeight: foundation("size.control.md"),
        paddingInline: foundation("space.4"),
        gap: foundation("space.2"),
        radius: foundation("radii.lg"),
        textStyle: foundation("typography.roles.label.md"),
      },
      lg: {
        minHeight: foundation("size.control.lg"),
        paddingInline: foundation("space.5"),
        gap: foundation("space.2"),
        radius: foundation("radii.xl"),
        textStyle: foundation("typography.roles.label.md"),
      },
    },
    variants: {
      solid: {
        slots: {
          root: {
            bg: colorPalette("solid"),
            color: colorPalette("contrast"),
            borderColor: colorPalette("solid"),
            shadow: foundation("effects.shadows.xs"),
          },
        },
      },
      subtle: {
        slots: {
          root: {
            bg: colorPalette("subtle"),
            color: colorPalette("fg"),
            borderColor: colorPalette("subtle"),
          },
        },
      },
      outline: {
        slots: {
          root: {
            bg: semantic("bg"),
            color: colorPalette("fg"),
            borderColor: colorPalette("border"),
          },
        },
      },
      ghost: {
        slots: {
          root: {
            bg: "transparent",
            color: colorPalette("fg"),
            borderColor: "transparent",
          },
        },
      },
    },
    states: {
      solid: {
        hover: {
          bg: colorPalette("emphasized"),
        },
        active: {
          bg: colorPalette("fg"),
        },
        disabled: {
          bg: semantic("bg.muted"),
          color: semantic("fg.subtle"),
          borderColor: semantic("border.muted"),
          shadow: foundation("effects.shadows.none"),
        },
        focusVisible: {
          ring: colorPalette("focusRing"),
          ringWidth: foundation("effects.focusRingWidths.md"),
        },
      },
      subtle: {
        hover: {
          bg: colorPalette("muted"),
        },
        active: {
          bg: colorPalette("emphasized"),
        },
        focusVisible: {
          ring: colorPalette("focusRing"),
          ringWidth: foundation("effects.focusRingWidths.md"),
        },
      },
      outline: {
        hover: {
          bg: colorPalette("subtle"),
        },
        active: {
          bg: colorPalette("muted"),
        },
        focusVisible: {
          ring: colorPalette("focusRing"),
          ringWidth: foundation("effects.focusRingWidths.md"),
        },
      },
      ghost: {
        hover: {
          bg: colorPalette("subtle"),
        },
        active: {
          bg: colorPalette("muted"),
        },
        focusVisible: {
          ring: colorPalette("focusRing"),
          ringWidth: foundation("effects.focusRingWidths.md"),
        },
      },
    },
    implementationNotes: [
      "Button remains the strongest palette-aware primitive in the current layer.",
      "Use `colorPalette` only at the component-consumption level, not in the semantic root.",
    ],
  },
  Input: {
    status: "usable",
    description: "Data-entry field that should feel neutral until intent is added by validation or palette context.",
    colorStrategy: "foundation-first",
    chakraModel: {
      component: "Input",
      kind: "recipe",
      paletteAware: false,
    },
    slots: ["field", "addon", "helperText"],
    sizes: {
      sm: {
        minHeight: foundation("size.control.sm"),
        paddingInline: foundation("space.3"),
        radius: foundation("radii.md"),
        textStyle: foundation("typography.roles.body.sm"),
      },
      md: {
        minHeight: foundation("size.control.md"),
        paddingInline: foundation("space.4"),
        radius: foundation("radii.lg"),
        textStyle: foundation("typography.roles.body.md"),
      },
      lg: {
        minHeight: foundation("size.control.lg"),
        paddingInline: foundation("space.4"),
        radius: foundation("radii.xl"),
        textStyle: foundation("typography.roles.body.lg"),
      },
    },
    variants: {
      outline: {
        slots: {
          field: {
            bg: semantic("bg.panel"),
            color: semantic("fg"),
            borderColor: semantic("border"),
          },
          helperText: {
            color: semantic("fg.muted"),
          },
        },
      },
      subtle: {
        slots: {
          field: {
            bg: semantic("bg.subtle"),
            color: semantic("fg"),
            borderColor: semantic("bg.subtle"),
          },
          helperText: {
            color: semantic("fg.muted"),
          },
        },
      },
    },
    states: {
      outline: {
        hover: {
          borderColor: semantic("border.emphasized"),
        },
        focusVisible: {
          borderColor: semantic("primary.border"),
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
        invalid: {
          borderColor: semantic("border.error"),
          ring: semantic("danger.focusRing"),
          helperTextColor: semantic("fg.error"),
        },
        disabled: {
          bg: semantic("bg.muted"),
          color: semantic("fg.subtle"),
          borderColor: semantic("border.subtle"),
        },
      },
      subtle: {
        hover: {
          bg: semantic("bg.muted"),
        },
        focusVisible: {
          bg: semantic("bg.panel"),
          borderColor: semantic("primary.border"),
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
        invalid: {
          borderColor: semantic("border.error"),
          ring: semantic("danger.focusRing"),
        },
        disabled: {
          bg: semantic("bg.muted"),
          color: semantic("fg.subtle"),
          borderColor: semantic("border.subtle"),
        },
      },
    },
    implementationNotes: [
      "Input remains a foundation-first component so product validation states can add intent without inventing new root tokens.",
    ],
  },
  Textarea: {
    status: "usable",
    description: "Multiline text field for longer user input while preserving the same semantic contract as Input.",
    colorStrategy: "foundation-first",
    chakraModel: {
      component: "Textarea",
      kind: "recipe",
      paletteAware: false,
    },
    slots: ["field", "helperText"],
    sizes: {
      sm: {
        minHeight: foundation("size.control.lg"),
        paddingInline: foundation("space.3"),
        paddingBlock: foundation("space.2"),
        radius: foundation("radii.md"),
        textStyle: foundation("typography.roles.body.sm"),
      },
      md: {
        minHeight: foundation("size.control.lg"),
        paddingInline: foundation("space.4"),
        paddingBlock: foundation("space.3"),
        radius: foundation("radii.lg"),
        textStyle: foundation("typography.roles.body.md"),
      },
      lg: {
        minHeight: foundation("size.control.lg"),
        paddingInline: foundation("space.4"),
        paddingBlock: foundation("space.4"),
        radius: foundation("radii.xl"),
        textStyle: foundation("typography.roles.body.lg"),
      },
    },
    variants: {
      outline: {
        slots: {
          field: {
            bg: semantic("bg.panel"),
            color: semantic("fg"),
            borderColor: semantic("border"),
          },
          helperText: {
            color: semantic("fg.muted"),
          },
        },
      },
      subtle: {
        slots: {
          field: {
            bg: semantic("bg.subtle"),
            color: semantic("fg"),
            borderColor: semantic("bg.subtle"),
          },
          helperText: {
            color: semantic("fg.muted"),
          },
        },
      },
    },
    states: {
      outline: {
        hover: {
          borderColor: semantic("border.emphasized"),
        },
        focusVisible: {
          borderColor: semantic("primary.border"),
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
        invalid: {
          borderColor: semantic("border.error"),
          ring: semantic("danger.focusRing"),
          helperTextColor: semantic("fg.error"),
        },
        disabled: {
          bg: semantic("bg.muted"),
          color: semantic("fg.subtle"),
          borderColor: semantic("border.subtle"),
        },
      },
      subtle: {
        hover: {
          bg: semantic("bg.muted"),
        },
        focusVisible: {
          bg: semantic("bg.panel"),
          borderColor: semantic("primary.border"),
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
        invalid: {
          borderColor: semantic("border.error"),
          ring: semantic("danger.focusRing"),
        },
        disabled: {
          bg: semantic("bg.muted"),
          color: semantic("fg.subtle"),
          borderColor: semantic("border.subtle"),
        },
      },
    },
    implementationNotes: [
      "Textarea should follow Input's semantic contract closely so single-line and multiline fields remain easy to map.",
    ],
  },
  Select: {
    status: "usable",
    description: "Choice field for constrained options, expressed as a neutral trigger plus surfaced content.",
    colorStrategy: "foundation-first",
    chakraModel: {
      component: "Select",
      kind: "recipe",
      paletteAware: false,
    },
    slots: ["trigger", "valueText", "indicator", "content", "item", "helperText"],
    sizes: {
      sm: {
        minHeight: foundation("size.control.sm"),
        paddingInline: foundation("space.3"),
        radius: foundation("radii.md"),
        textStyle: foundation("typography.roles.body.sm"),
      },
      md: {
        minHeight: foundation("size.control.md"),
        paddingInline: foundation("space.4"),
        radius: foundation("radii.lg"),
        textStyle: foundation("typography.roles.body.md"),
      },
      lg: {
        minHeight: foundation("size.control.lg"),
        paddingInline: foundation("space.4"),
        radius: foundation("radii.xl"),
        textStyle: foundation("typography.roles.body.lg"),
      },
    },
    variants: {
      outline: {
        slots: {
          trigger: {
            bg: semantic("bg.panel"),
            color: semantic("fg"),
            borderColor: semantic("border"),
          },
          content: {
            bg: semantic("bg.panel"),
            borderColor: semantic("border.subtle"),
            shadow: foundation("effects.shadows.lg"),
          },
          item: {
            color: semantic("fg"),
          },
          helperText: {
            color: semantic("fg.muted"),
          },
        },
      },
      subtle: {
        slots: {
          trigger: {
            bg: semantic("bg.subtle"),
            color: semantic("fg"),
            borderColor: semantic("bg.subtle"),
          },
          content: {
            bg: semantic("bg.panel"),
            borderColor: semantic("border.subtle"),
            shadow: foundation("effects.shadows.md"),
          },
          item: {
            color: semantic("fg"),
          },
          helperText: {
            color: semantic("fg.muted"),
          },
        },
      },
    },
    states: {
      outline: {
        hover: {
          borderColor: semantic("border.emphasized"),
        },
        open: {
          borderColor: semantic("primary.border"),
          shadow: foundation("effects.shadows.md"),
        },
        selected: {
          itemBg: semantic("primary.subtle"),
          itemColor: semantic("primary.fg"),
        },
        focusVisible: {
          borderColor: semantic("primary.border"),
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
        invalid: {
          borderColor: semantic("border.error"),
          ring: semantic("danger.focusRing"),
          helperTextColor: semantic("fg.error"),
        },
        disabled: {
          bg: semantic("bg.muted"),
          color: semantic("fg.subtle"),
          borderColor: semantic("border.subtle"),
        },
      },
      subtle: {
        hover: {
          bg: semantic("bg.muted"),
        },
        open: {
          bg: semantic("bg.panel"),
          borderColor: semantic("primary.border"),
        },
        selected: {
          itemBg: semantic("primary.subtle"),
          itemColor: semantic("primary.fg"),
        },
        focusVisible: {
          borderColor: semantic("primary.border"),
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
        invalid: {
          borderColor: semantic("border.error"),
          ring: semantic("danger.focusRing"),
          helperTextColor: semantic("fg.error"),
        },
        disabled: {
          bg: semantic("bg.muted"),
          color: semantic("fg.subtle"),
          borderColor: semantic("border.subtle"),
        },
      },
    },
    implementationNotes: [
      "Select stays foundation-first because selection meaning should be driven by content state before brand emphasis.",
      "Open-state layering should reuse panel and shadow primitives instead of new component-only surfaces.",
    ],
  },
  Checkbox: {
    status: "usable",
    description: "Compact boolean choice control for multi-select form workflows.",
    colorStrategy: "foundation-first",
    chakraModel: {
      component: "Checkbox",
      kind: "recipe",
      paletteAware: false,
    },
    slots: ["root", "control", "label", "helperText", "icon"],
    sizes: {
      sm: {
        controlSize: foundation("space.4"),
        gap: foundation("space.2"),
        radius: foundation("radii.sm"),
        textStyle: foundation("typography.roles.body.sm"),
      },
      md: {
        controlSize: foundation("space.5"),
        gap: foundation("space.2"),
        radius: foundation("radii.md"),
        textStyle: foundation("typography.roles.body.md"),
      },
      lg: {
        controlSize: foundation("space.6"),
        gap: foundation("space.3"),
        radius: foundation("radii.md"),
        textStyle: foundation("typography.roles.body.md"),
      },
    },
    variants: {
      outline: {
        slots: {
          control: {
            bg: semantic("bg.panel"),
            borderColor: semantic("border"),
          },
          label: {
            color: semantic("fg"),
          },
          helperText: {
            color: semantic("fg.muted"),
          },
        },
      },
      subtle: {
        slots: {
          control: {
            bg: semantic("bg.subtle"),
            borderColor: semantic("border.subtle"),
          },
          label: {
            color: semantic("fg"),
          },
          helperText: {
            color: semantic("fg.muted"),
          },
        },
      },
    },
    states: {
      outline: {
        hover: {
          borderColor: semantic("border.emphasized"),
        },
        checked: {
          bg: semantic("primary.solid"),
          borderColor: semantic("primary.border"),
          iconColor: semantic("primary.contrast"),
        },
        indeterminate: {
          bg: semantic("primary.solid"),
          borderColor: semantic("primary.border"),
          iconColor: semantic("primary.contrast"),
        },
        focusVisible: {
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
        invalid: {
          borderColor: semantic("border.error"),
          helperTextColor: semantic("fg.error"),
        },
        disabled: {
          bg: semantic("bg.muted"),
          borderColor: semantic("border.subtle"),
          labelColor: semantic("fg.subtle"),
        },
      },
      subtle: {
        hover: {
          bg: semantic("bg.muted"),
        },
        checked: {
          bg: semantic("primary.solid"),
          borderColor: semantic("primary.border"),
          iconColor: semantic("primary.contrast"),
        },
        indeterminate: {
          bg: semantic("primary.solid"),
          borderColor: semantic("primary.border"),
          iconColor: semantic("primary.contrast"),
        },
        focusVisible: {
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
        invalid: {
          borderColor: semantic("border.error"),
          helperTextColor: semantic("fg.error"),
        },
        disabled: {
          bg: semantic("bg.muted"),
          borderColor: semantic("border.subtle"),
          labelColor: semantic("fg.subtle"),
        },
      },
    },
    implementationNotes: [
      "Checkbox should stay neutral by default and only become brand-emphasized in checked or indeterminate states.",
    ],
  },
  RadioGroup: {
    status: "usable",
    description: "Single-choice grouped control for mutually exclusive selection.",
    colorStrategy: "foundation-first",
    chakraModel: {
      component: "RadioGroup",
      kind: "recipe",
      paletteAware: false,
    },
    slots: ["root", "item", "control", "indicator", "label", "helperText"],
    sizes: {
      sm: {
        controlSize: foundation("space.4"),
        gap: foundation("space.2"),
        textStyle: foundation("typography.roles.body.sm"),
      },
      md: {
        controlSize: foundation("space.5"),
        gap: foundation("space.2"),
        textStyle: foundation("typography.roles.body.md"),
      },
      lg: {
        controlSize: foundation("space.6"),
        gap: foundation("space.3"),
        textStyle: foundation("typography.roles.body.md"),
      },
    },
    variants: {
      outline: {
        slots: {
          control: {
            bg: semantic("bg.panel"),
            borderColor: semantic("border"),
          },
          label: {
            color: semantic("fg"),
          },
          helperText: {
            color: semantic("fg.muted"),
          },
        },
      },
      subtle: {
        slots: {
          control: {
            bg: semantic("bg.subtle"),
            borderColor: semantic("border.subtle"),
          },
          label: {
            color: semantic("fg"),
          },
          helperText: {
            color: semantic("fg.muted"),
          },
        },
      },
    },
    states: {
      outline: {
        hover: {
          borderColor: semantic("border.emphasized"),
        },
        selected: {
          borderColor: semantic("primary.border"),
          indicatorBg: semantic("primary.solid"),
          indicatorColor: semantic("primary.contrast"),
        },
        focusVisible: {
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
        invalid: {
          borderColor: semantic("border.error"),
          helperTextColor: semantic("fg.error"),
        },
        disabled: {
          bg: semantic("bg.muted"),
          borderColor: semantic("border.subtle"),
          labelColor: semantic("fg.subtle"),
        },
      },
      subtle: {
        hover: {
          bg: semantic("bg.muted"),
        },
        selected: {
          borderColor: semantic("primary.border"),
          indicatorBg: semantic("primary.solid"),
          indicatorColor: semantic("primary.contrast"),
        },
        focusVisible: {
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
        invalid: {
          borderColor: semantic("border.error"),
          helperTextColor: semantic("fg.error"),
        },
        disabled: {
          bg: semantic("bg.muted"),
          borderColor: semantic("border.subtle"),
          labelColor: semantic("fg.subtle"),
        },
      },
    },
    implementationNotes: [
      "RadioGroup should share form-state semantics with Checkbox so grouped choice controls stay predictable.",
    ],
  },
  Switch: {
    status: "usable",
    description: "Boolean toggle control for settings and product preferences.",
    colorStrategy: "foundation-first",
    chakraModel: {
      component: "Switch",
      kind: "recipe",
      paletteAware: false,
    },
    slots: ["root", "track", "thumb", "label", "helperText"],
    sizes: {
      sm: {
        trackWidth: foundation("space.8"),
        trackHeight: foundation("space.5"),
        thumbSize: foundation("space.4"),
        gap: foundation("space.2"),
        textStyle: foundation("typography.roles.body.sm"),
      },
      md: {
        trackWidth: foundation("space.10"),
        trackHeight: foundation("space.6"),
        thumbSize: foundation("space.5"),
        gap: foundation("space.2"),
        textStyle: foundation("typography.roles.body.md"),
      },
      lg: {
        trackWidth: foundation("space.12"),
        trackHeight: foundation("space.8"),
        thumbSize: foundation("space.6"),
        gap: foundation("space.3"),
        textStyle: foundation("typography.roles.body.md"),
      },
    },
    variants: {
      outline: {
        slots: {
          track: {
            bg: semantic("bg.muted"),
            borderColor: semantic("border"),
          },
          thumb: {
            bg: semantic("bg"),
            shadow: foundation("effects.shadows.sm"),
          },
          label: {
            color: semantic("fg"),
          },
          helperText: {
            color: semantic("fg.muted"),
          },
        },
      },
      subtle: {
        slots: {
          track: {
            bg: semantic("bg.subtle"),
            borderColor: semantic("border.subtle"),
          },
          thumb: {
            bg: semantic("bg"),
            shadow: foundation("effects.shadows.xs"),
          },
          label: {
            color: semantic("fg"),
          },
          helperText: {
            color: semantic("fg.muted"),
          },
        },
      },
    },
    states: {
      outline: {
        hover: {
          borderColor: semantic("border.emphasized"),
        },
        checked: {
          trackBg: semantic("primary.solid"),
          trackBorderColor: semantic("primary.border"),
          thumbBg: semantic("primary.contrast"),
        },
        focusVisible: {
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
        invalid: {
          trackBorderColor: semantic("border.error"),
          helperTextColor: semantic("fg.error"),
        },
        disabled: {
          trackBg: semantic("bg.muted"),
          trackBorderColor: semantic("border.subtle"),
          thumbBg: semantic("bg.subtle"),
          labelColor: semantic("fg.subtle"),
        },
      },
      subtle: {
        hover: {
          trackBg: semantic("bg.muted"),
        },
        checked: {
          trackBg: semantic("primary.solid"),
          trackBorderColor: semantic("primary.border"),
          thumbBg: semantic("primary.contrast"),
        },
        focusVisible: {
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
        invalid: {
          trackBorderColor: semantic("border.error"),
          helperTextColor: semantic("fg.error"),
        },
        disabled: {
          trackBg: semantic("bg.muted"),
          trackBorderColor: semantic("border.subtle"),
          thumbBg: semantic("bg.subtle"),
          labelColor: semantic("fg.subtle"),
        },
      },
    },
    implementationNotes: [
      "Switch should express state through the track and thumb without introducing a new semantic family.",
    ],
  },
  Alert: {
    status: "usable",
    description: "Feedback block that maps product state to semantic status tokens.",
    colorStrategy: "status",
    chakraModel: {
      component: "Alert",
      kind: "recipe",
      paletteAware: false,
    },
    slots: ["container", "icon", "title", "description"],
    sizes: {
      md: {
        gap: foundation("space.3"),
        padding: foundation("space.4"),
        radius: foundation("radii.lg"),
        titleStyle: foundation("typography.roles.label.md"),
        bodyStyle: foundation("typography.roles.body.sm"),
      },
    },
    variants: {
      info: {
        slots: {
          container: {
            bg: semantic("info.subtle"),
            borderColor: semantic("border.info"),
          },
          icon: {
            color: semantic("info.fg"),
          },
          title: {
            color: semantic("fg.info"),
          },
          description: {
            color: semantic("fg"),
          },
        },
      },
      success: {
        slots: {
          container: {
            bg: semantic("success.subtle"),
            borderColor: semantic("border.success"),
          },
          icon: {
            color: semantic("success.fg"),
          },
          title: {
            color: semantic("fg.success"),
          },
          description: {
            color: semantic("fg"),
          },
        },
      },
      warning: {
        slots: {
          container: {
            bg: semantic("warning.subtle"),
            borderColor: semantic("border.warning"),
          },
          icon: {
            color: semantic("warning.fg"),
          },
          title: {
            color: semantic("fg.warning"),
          },
          description: {
            color: semantic("fg"),
          },
        },
      },
      danger: {
        slots: {
          container: {
            bg: semantic("danger.subtle"),
            borderColor: semantic("border.error"),
          },
          icon: {
            color: semantic("danger.fg"),
          },
          title: {
            color: semantic("fg.error"),
          },
          description: {
            color: semantic("fg"),
          },
        },
      },
    },
    states: {},
    implementationNotes: [
      "Alert uses semantic feedback roles directly instead of introducing palette-first status naming.",
    ],
  },
  Badge: {
    status: "usable",
    description: "Compact status and metadata primitive that can stay neutral or palette-aware depending on variant.",
    colorStrategy: "palette",
    chakraModel: {
      component: "Badge",
      kind: "recipe",
      paletteAware: true,
    },
    slots: ["root", "label", "icon"],
    sizes: {
      sm: {
        minHeight: foundation("size.control.sm"),
        paddingInline: foundation("space.2"),
        gap: foundation("space.1_5"),
        radius: foundation("radii.full"),
        textStyle: foundation("typography.roles.label.sm"),
      },
      md: {
        minHeight: foundation("size.control.sm"),
        paddingInline: foundation("space.3"),
        gap: foundation("space.1_5"),
        radius: foundation("radii.full"),
        textStyle: foundation("typography.roles.label.sm"),
      },
    },
    variants: {
      solid: {
        slots: {
          root: {
            bg: colorPalette("solid"),
            color: colorPalette("contrast"),
            borderColor: colorPalette("solid"),
          },
        },
      },
      subtle: {
        slots: {
          root: {
            bg: colorPalette("subtle"),
            color: colorPalette("fg"),
            borderColor: colorPalette("subtle"),
          },
        },
      },
      outline: {
        slots: {
          root: {
            bg: "transparent",
            color: colorPalette("fg"),
            borderColor: colorPalette("border"),
          },
        },
      },
    },
    states: {
      solid: {},
      subtle: {},
      outline: {},
    },
    implementationNotes: [
      "Badge is the first compact palette-aware primitive after Button and should stay intentionally simple.",
    ],
  },
  Card: {
    status: "usable",
    description: "Neutral surface wrapper. Card itself should not create a new root token family.",
    colorStrategy: "surface",
    chakraModel: {
      component: "Card",
      kind: "recipe",
      paletteAware: false,
    },
    slots: ["container", "header", "body", "footer"],
    sizes: {
      md: {
        radius: foundation("radii.xl"),
        padding: foundation("space.4"),
        gap: foundation("space.3"),
      },
    },
    variants: {
      outline: {
        slots: {
          container: {
            bg: semantic("bg.panel"),
            borderColor: semantic("border"),
            shadow: foundation("effects.shadows.none"),
          },
          header: {
            color: semantic("fg"),
          },
          body: {
            color: semantic("fg.muted"),
          },
        },
      },
      elevated: {
        slots: {
          container: {
            bg: semantic("bg.panel"),
            borderColor: semantic("border.subtle"),
            shadow: foundation("effects.shadows.md"),
          },
          header: {
            color: semantic("fg"),
          },
          body: {
            color: semantic("fg.muted"),
          },
        },
      },
      subtle: {
        slots: {
          container: {
            bg: semantic("bg.subtle"),
            borderColor: semantic("border.subtle"),
            shadow: foundation("effects.shadows.none"),
          },
          header: {
            color: semantic("fg"),
          },
          body: {
            color: semantic("fg.muted"),
          },
        },
      },
    },
    states: {},
    implementationNotes: [
      "Card should consume shared surface semantics such as `bg.panel` instead of inventing root-level component tokens.",
    ],
  },
  Dialog: {
    status: "usable",
    description: "Layered surface pattern composed from panel, overlay, and focus/elevation primitives.",
    colorStrategy: "surface",
    chakraModel: {
      component: "Dialog",
      kind: "slot-recipe",
      paletteAware: false,
    },
    slots: ["backdrop", "positioner", "content", "header", "body", "footer", "closeTrigger"],
    sizes: {
      md: {
        maxWidth: foundation("layout.containers.prose"),
        radius: foundation("radii.2xl"),
        padding: foundation("space.6"),
        gap: foundation("space.4"),
      },
    },
    variants: {
      default: {
        slots: {
          backdrop: {
            bg: semantic("bg.inverted"),
            opacity: foundation("effects.opacity.0_4"),
          },
          content: {
            bg: semantic("bg.panel"),
            color: semantic("fg"),
            borderColor: semantic("border.subtle"),
            shadow: foundation("effects.shadows.xl"),
          },
          closeTrigger: {
            color: semantic("fg.muted"),
          },
        },
      },
    },
    states: {
      default: {
        focusVisible: {
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.md"),
        },
      },
    },
    implementationNotes: [
      "Dialog remains a surface-and-elevation component rather than a palette-driven one.",
    ],
  },
  Tabs: {
    status: "usable",
    description: "Section-switching primitive for denser content areas and compact multi-view surfaces.",
    colorStrategy: "foundation-first",
    chakraModel: {
      component: "Tabs",
      kind: "slot-recipe",
      paletteAware: false,
    },
    slots: ["root", "list", "trigger", "indicator", "content"],
    sizes: {
      sm: {
        minHeight: foundation("size.control.sm"),
        gap: foundation("space.1_5"),
        radius: foundation("radii.md"),
        textStyle: foundation("typography.roles.label.sm"),
      },
      md: {
        minHeight: foundation("size.control.md"),
        gap: foundation("space.2"),
        radius: foundation("radii.lg"),
        textStyle: foundation("typography.roles.label.md"),
      },
      lg: {
        minHeight: foundation("size.control.lg"),
        gap: foundation("space.2"),
        radius: foundation("radii.xl"),
        textStyle: foundation("typography.roles.label.md"),
      },
    },
    variants: {
      line: {
        slots: {
          list: {
            borderColor: semantic("border.subtle"),
          },
          trigger: {
            color: semantic("fg.muted"),
          },
          indicator: {
            bg: semantic("primary.solid"),
          },
          content: {
            color: semantic("fg"),
          },
        },
      },
      enclosed: {
        slots: {
          list: {
            bg: semantic("bg.subtle"),
            borderColor: semantic("border.subtle"),
          },
          trigger: {
            color: semantic("fg.muted"),
            borderColor: "transparent",
          },
          content: {
            bg: semantic("bg.panel"),
            color: semantic("fg"),
            borderColor: semantic("border.subtle"),
          },
        },
      },
      subtle: {
        slots: {
          list: {
            bg: semantic("bg.subtle"),
          },
          trigger: {
            color: semantic("fg.muted"),
          },
          content: {
            color: semantic("fg"),
          },
        },
      },
    },
    states: {
      line: {
        hover: {
          triggerColor: semantic("fg"),
        },
        selected: {
          triggerColor: semantic("primary.fg"),
          indicatorBg: semantic("primary.solid"),
        },
        disabled: {
          triggerColor: semantic("fg.subtle"),
        },
        focusVisible: {
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
      },
      enclosed: {
        hover: {
          triggerBg: semantic("bg.panel"),
        },
        selected: {
          triggerBg: semantic("bg.panel"),
          triggerColor: semantic("fg"),
          triggerBorderColor: semantic("border.subtle"),
        },
        disabled: {
          triggerColor: semantic("fg.subtle"),
        },
        focusVisible: {
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
      },
      subtle: {
        hover: {
          triggerBg: semantic("bg.muted"),
        },
        selected: {
          triggerBg: semantic("primary.subtle"),
          triggerColor: semantic("primary.fg"),
        },
        disabled: {
          triggerColor: semantic("fg.subtle"),
        },
        focusVisible: {
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
      },
    },
    implementationNotes: [
      "Tabs should remain content-navigation primitives, not miniature buttons.",
    ],
  },
  Accordion: {
    status: "usable",
    description: "Disclosure primitive for progressive reveal patterns such as FAQ and settings groups.",
    colorStrategy: "foundation-first",
    chakraModel: {
      component: "Accordion",
      kind: "slot-recipe",
      paletteAware: false,
    },
    slots: ["root", "item", "trigger", "indicator", "panel"],
    sizes: {
      sm: {
        padding: foundation("space.3"),
        gap: foundation("space.2"),
        radius: foundation("radii.lg"),
        titleStyle: foundation("typography.roles.label.sm"),
        bodyStyle: foundation("typography.roles.body.sm"),
      },
      md: {
        padding: foundation("space.4"),
        gap: foundation("space.3"),
        radius: foundation("radii.xl"),
        titleStyle: foundation("typography.roles.label.md"),
        bodyStyle: foundation("typography.roles.body.sm"),
      },
      lg: {
        padding: foundation("space.5"),
        gap: foundation("space.3"),
        radius: foundation("radii.xl"),
        titleStyle: foundation("typography.roles.label.md"),
        bodyStyle: foundation("typography.roles.body.md"),
      },
    },
    variants: {
      outline: {
        slots: {
          item: {
            bg: semantic("bg.panel"),
            borderColor: semantic("border.subtle"),
          },
          trigger: {
            color: semantic("fg"),
          },
          indicator: {
            color: semantic("fg.muted"),
          },
          panel: {
            color: semantic("fg.muted"),
          },
        },
      },
      subtle: {
        slots: {
          item: {
            bg: semantic("bg.subtle"),
            borderColor: semantic("border.subtle"),
          },
          trigger: {
            color: semantic("fg"),
          },
          indicator: {
            color: semantic("fg.muted"),
          },
          panel: {
            color: semantic("fg.muted"),
          },
        },
      },
    },
    states: {
      outline: {
        hover: {
          itemBorderColor: semantic("border.emphasized"),
        },
        open: {
          itemBg: semantic("bg.panel"),
          indicatorColor: semantic("primary.fg"),
        },
        disabled: {
          triggerColor: semantic("fg.subtle"),
        },
        focusVisible: {
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
      },
      subtle: {
        hover: {
          itemBg: semantic("bg.muted"),
        },
        open: {
          itemBg: semantic("bg.panel"),
          indicatorColor: semantic("primary.fg"),
        },
        disabled: {
          triggerColor: semantic("fg.subtle"),
        },
        focusVisible: {
          ring: semantic("primary.focusRing"),
          ringWidth: foundation("effects.focusRingWidths.sm"),
        },
      },
    },
    implementationNotes: [
      "Accordion should share disclosure semantics with FAQ-style composites while remaining reusable for product settings and help surfaces.",
    ],
  },
};

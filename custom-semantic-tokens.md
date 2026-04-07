# Custom Semantic Tokens

## 1. Purpose

This document is the long-term guide for our semantic token system, with Chakra
UI v3 as the current first implementation adapter.

It is used to guide:

- token definition and naming
- Figma variable organization
- Chakra theme implementation
- MCP-based component library construction
- page generation from component tokens

The semantic layer itself should remain reusable above Chakra whenever
possible.

The corresponding data source is [custom-semantic-tokens.mjs](./custom-semantic-tokens.mjs).

The next implementation layer now starts in [recipes/component-recipes.mjs](./recipes/component-recipes.mjs).

## 2. Core Position

Our custom tokens should be semantic first, not raw color first.

That means the root layer should describe UI meaning:

- `bg`
- `fg`
- `border`
- `primary`
- `secondary`
- `info`
- `success`
- `warning`
- `danger`

Instead of exposing root tokens such as `blue.500`, `red.300`, or other palette names directly to product design decisions, we map those colors underneath the semantic layer.

## 3. Why Not Put Raw Colors First

If the top layer is color-name driven, then every brand update, theme adjustment, or accessibility correction forces downstream redesign.

If the top layer is semantic:

- design can change brand colors without renaming every component
- Chakra recipes stay more stable
- Figma variables remain meaningful during component creation
- MCP workflows can generate components and pages against intent, not against temporary pigment choices

## 4. Chakra UI v3 Compatibility Strategy

We are not replacing Chakra's model. We are aligning with it.

We also should not mistake Chakra's consumption model for the root system
itself.

The system is split into two layers:

### 4.1 Foundation Semantic Layer

This layer is for shared UI roles.

- `bg`
- `bg.subtle`
- `bg.muted`
- `bg.emphasized`
- `bg.inverted`
- `bg.panel`
- `fg`
- `fg.muted`
- `fg.subtle`
- `fg.inverted`
- `fg.error`
- `fg.warning`
- `fg.success`
- `fg.info`
- `border`
- `border.subtle`
- `border.muted`
- `border.emphasized`
- `border.inverted`
- `border.error`
- `border.warning`
- `border.success`
- `border.info`

### 4.2 Palette Semantic Layer

This layer exists to stay compatible with Chakra UI v3 `colorPalette`.

Supported groups:

- `primary`
- `secondary`
- `info`
- `success`
- `warning`
- `danger`

Each group exposes these slots:

- `solid`
- `contrast`
- `fg`
- `subtle`
- `muted`
- `emphasized`
- `border`
- `focusRing`

This lets Chakra components keep using palette-aware recipes without forcing us back into raw color naming.

## 4.3 Boundary Rule

Use this distinction consistently:

- semantic layer:
  describes UI meaning
- Chakra layer:
  describes how Chakra consumes that meaning

Examples:

- `focusRing` belongs to semantics
- `colorPalette` belongs to Chakra-compatible consumption
- `bg.panel` is semantic
- `Button.solid.bg -> primary.solid` is component or adapter mapping

This is what keeps the system reusable if a future implementation target is
`shadcn/ui` or another component library.

## 5. Key Decisions

### 5.1 `focusRing` should stay semantic

`focusRing` describes interaction state, not a specific component. It belongs in the semantic system.

### 5.2 `bg/card` should not be a root token

`card` is a component scenario, not a universal semantic role.

At the foundation layer we use:

- `bg.panel`

Then later, a Card recipe may map:

- `Card.container.bg -> bg.panel`

This keeps the root system small and reusable.

### 5.3 Keep Chakra naming where it is already good

Chakra v3 already gives us useful semantics like:

- `fg`
- `bg`
- `border`
- `focusRing`
- `colorPalette`

We should reuse those concepts instead of inventing parallel naming.

### 5.4 `secondary` is a brand palette, not subtitle text

There are two different meanings of "secondary", and they should not be mixed:

- brand `secondary`: a second brand palette for components, accents, and alternative emphasis
- text secondary: a lower-emphasis text role

In our system:

- brand secondary should use `secondary.*`
- secondary text should still use `fg.muted`
- lower-emphasis helper text can use `fg.subtle`

## 6. What The Root Layer Should Not Contain

The root semantic layer should avoid:

- component names such as `card`, `modal`, `button`, `input`
- temporary visual decisions such as `bluePrimary`, `warmGrayBg`
- duplicated meanings such as both `text.secondary` and `fg.muted`

Those belong either to:

- palette mapping
- component recipes
- product-level customization

## 7. Recommended Naming Rules

### 7.1 Foundation

- use `bg.*` for surfaces
- use `fg.*` for text and icon foregrounds
- use `border.*` for stroke and divider semantics

### 7.2 Palettes

- keep group names stable and product-friendly
- prefer `primary` for brand
- use `secondary` when the product has a real second brand palette, not when the need is only lower text emphasis
- prefer `danger` in palette groups for Chakra compatibility
- prefer `error` in foreground and border feedback semantics where the meaning is state-driven rather than palette-driven

### 7.3 Component Layer

Component-level tokens should only appear after the foundation is stable.

Examples:

- `Button.solid.bg -> primary.solid`
- `Button.secondary.bg -> secondary.solid`
- `Button.solid.color -> primary.contrast`
- `Input.focus.ring -> primary.focusRing`
- `Card.bg -> bg.panel`
- `Alert.error.border -> border.error`

## 8. Auto-Generate Brand Palette From One Seed

Yes, this should be supported.

The right approach is:

1. define one seed color for a palette role
2. generate a full color scale from that seed
3. map the generated scale into semantic slots

Recommended anchor:

- treat the brand seed as tone `600`

Example:

- `primary = #00BFF6`

From that one seed we can derive:

- `50`
- `100`
- `200`
- `300`
- `400`
- `500`
- `600`
- `700`
- `800`
- `900`
- `950`

Then map those tones into Chakra-friendly semantic slots:

- `subtle <- 100`
- `muted <- 200`
- `emphasized <- 300`
- `focusRing <- 500`
- `border <- 500`
- `solid <- 600`
- `fg <- 700`
- `contrast <- based on readable contrast`

This is better than hand-adjusting every slot because:

- brand refresh becomes one input change
- Figma and code can regenerate from the same seed
- `design to code` and `code to design` stay much easier to sync

The implementation for this now exists in [custom-semantic-tokens.mjs](./custom-semantic-tokens.mjs) through:

- `paletteGenerationRecipe`
- `generateColorScaleFromSeed`
- `createSemanticPaletteFromScale`
- `brandPaletteSeedStrategy`
- `generatedBrandPaletteExamples`

## 9. Migration Mapping

Recommended migration from older naming:

- `text` -> `fg`
- `text.secondary` -> `fg.muted`
- `text.tertiary` -> `fg.subtle`
- `text.inverse` -> `fg.inverted`
- `text.brand` -> `primary.fg`
- `text.disabled` -> `fg.subtle`
- `bg.surface` -> `bg.panel`
- `border.strong` -> `border.emphasized`
- `border.focus` -> `primary.focusRing`

## 10. Foundation Integration

The current [token.json](./token.json) was useful as an import snapshot, but it should not be treated as the long-term mother file.

The long-term readable base should live in [README.md](./foundation/README.md) and the documents inside [foundation/](./foundation/).

What it already contains well:

- global color ramps
- fonts
- font sizes
- line heights
- spacing
- radii
- borders
- breakpoints
- many typography tokens

What it does not yet contain as a clear layer:

- semantic aliases
- component tokens
- recipe/state mappings

So the recommended architecture is:

1. `foundation/*.md` = canonical foundation layer
2. `foundation/foundation-primitives.mjs` = executable foundation mirror
3. `custom-semantic-tokens.mjs` = semantic layer
4. component recipe tokens = component layer
5. Figma documentation pages = communication layer

### 10.1 Suggested layer mapping

- `global.blue.600` or generated brand seed ramp -> palette source
- `primary.solid`, `secondary.subtle`, `fg.muted`, `bg.panel` -> semantic layer
- `Button.solid.bg`, `Input.focus.ring`, `Card.bg` -> component layer
- documentation pages in Figma -> examples, constraints, usage rules

### 10.2 Why this helps design to code

Design to code:

- design uses semantic variables
- components consume semantic tokens
- code recipes map to the same semantic names

Code to design:

- code only needs to expose semantic and component tokens
- Figma can rebuild visual docs from the same meaning layer
- seed palette changes can regenerate both code and Figma outputs

### 10.3 What should stay in foundation

- ramps
- spacing scale
- radius scale
- typography primitives
- breakpoint primitives

### 10.4 What should move above foundation

- `fg.muted`
- `bg.panel`
- `secondary.solid`
- `primary.focusRing`
- `Button.surface.hover.bg`
- `Alert.warning.border`

## 11. Figma Presentation Rules

Our custom semantic token page should visually follow the Chakra `Theme` page structure, especially the original:

- `Theme / Semantic Tokens_light`
- `Theme / Semantic Tokens_dark`

The reason is not only aesthetics. It also improves readability and future maintenance because the team can compare our custom semantic layer directly against Chakra's native theme presentation.

### 11.1 Layout principles

- use separate light and dark sections
- keep the same visual rhythm as Chakra Theme
- use clearer title hierarchy
- avoid wrapping everything in a custom dashboard-like card
- prefer Chakra-like swatch rows and token grouping

### 11.2 Current custom page goal

The custom page is for semantic color definition first.

That means:

- foundation groups first
- palette groups second
- component recipes later

At the same time, broader foundation documentation pages should follow the clearer structure from your screenshots:

- top banner with page identity
- left column for rules and narrative
- right column for visual examples and component usage

This page type is better for:

- spacing
- radius
- typography
- icon rules
- layout rules
- button rules

So we should separate two page types:

1. semantic inventory pages
2. foundation guidance pages

## 12. File Responsibilities

### 12.1 [custom-semantic-tokens.mjs](./custom-semantic-tokens.mjs)

This file is the machine-readable source of truth.

It should contain:

- token values
- mode values
- Figma variable collection blueprint
- display grouping metadata

### 12.2 `custom-semantic-tokens.md`

This file is the human-readable system guide.

It should contain:

- why the system is structured this way
- how Chakra compatibility is preserved
- how to build component tokens on top
- how to use MCP and Figma with it

## 13. Implementation Path

We should move in this order:

1. Stabilize semantic color tokens.
2. Align Figma variable names and presentation.
3. Define component token mappings for key Chakra components.
4. Build or revise component library assets in Figma.
5. Use those components and tokens to generate pages.

## 14. Component Library Guidance

When creating a custom component library on top of Chakra UI v3, the preferred order is:

1. tokens
2. typography and spacing rules
3. primitive patterns
4. core components
5. complex compositions
6. page templates

Recommended first components:

- `Button`
- `Input`
- `Textarea`
- `Select`
- `Alert`
- `Badge`
- `Card`
- `Dialog`

Each component should map to semantic tokens first, and only secondarily to raw palette values.

## 15. MCP Workflow Guidance

### 15.1 When using Figma MCP to maintain the design system

Use the flow below:

1. update semantic variables
2. validate light and dark modes
3. update component mappings
4. update showcase/documentation pages

### 15.2 When using MCP to create components

Before creating new component visuals:

- check whether the needed semantic tokens already exist
- bind fills, text, strokes, and effects to tokens
- keep component-level decisions out of the root variable layer

### 15.3 When using MCP to create pages

Generated pages should consume:

- foundation semantics for background, text, and border
- palette semantics for status, emphasis, and interactive highlights
- component tokens for final recipe behavior

Page generation should not directly depend on raw palette ramps unless the page is specifically documenting the palette itself.

## 16. Design To Code / Code To Design Bridge

Recommended bridge:

1. global token primitives come from foundation
2. semantic tokens come from `custom-semantic-tokens.mjs`
3. Chakra theme recipes consume semantic tokens
4. Figma variables mirror semantic tokens
5. Figma component docs describe recipe usage
6. page generation uses components first, not raw variables first

In practice:

- changing a radius or spacing scale starts in foundation
- changing semantic roles starts in `custom-semantic-tokens.mjs`
- changing button behavior starts in component recipes
- changing a design system guidance page starts in Figma documentation pages

## 17. Practical Rules For Future Work

- do not expand root tokens casually
- if a token sounds like a component, move it to the component layer
- if a token sounds like a state, keep it semantic
- if Chakra already has a good concept, prefer Chakra's concept
- if a design decision only exists in one component, do not promote it to the foundation

## 18. Next Recommended Step

After the semantic color layer is stable, define component-level mappings for:

- `Button`
- `Input`
- `Alert`

That will give us a complete bridge from:

- custom tokens
- to Chakra theme recipes
- to Figma components
- to MCP-generated pages

This is the minimum viable full-system loop.

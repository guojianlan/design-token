# Foundation

## Purpose

This folder is the long-term foundation base for the design system.

It was initially derived by parsing the current [token.json](../token.json), but from this point forward the documentation in this folder should be treated as the canonical explanation layer.

This folder is the base for:

- design foundation setup
- design to code workflows
- code to design workflows
- Figma variable planning
- Chakra UI theme mapping

## File Map

- [color.md](./color.md)
  Covers global color ramps and existing semantic-like color groups in `Theme V0` and `Theme V1`.
- [space-and-size.md](./space-and-size.md)
  Covers spacing, sizing, radii, border widths, and viewport-related size primitives.
- [typography.md](./typography.md)
  Covers fonts, font sizes, line heights, letter spacing, and existing typography token structure.
- [layout.md](./layout.md)
  Covers breakpoints, containers, responsive container padding, and responsive typography mapping.
- [effects.md](./effects.md)
  Covers shadows, focus ring effects, opacity, and gradients.
- [semantic-bridge.md](./semantic-bridge.md)
  Explains how the foundation layer connects to semantic tokens and component recipes.
- [foundation-primitives.mjs](./foundation-primitives.mjs)
  Machine-readable foundation contract used by recipes and validation.

## Input Snapshot

The current [token.json](../token.json) was used as an import snapshot and parsing source.

It should not be treated as the only future source of truth.

## Connected Files

- [token.json](../token.json)
  Import and export artifact for Token Studio compatibility.
- [custom-semantic-tokens.mjs](../custom-semantic-tokens.mjs)
  Machine-readable semantic token layer.
- [custom-semantic-tokens.md](../custom-semantic-tokens.md)
  Human-readable semantic system guide.
- [recipes/component-recipes.mjs](../recipes/component-recipes.mjs)
  Initial component recipe layer for design-driven implementation.
- [README.md](../README.md)
  Repository-level engine overview and workflow entry point.

## Recommended Layering

Use these layers in order:

1. `foundation/*.md`
   Canonical natural-language foundation definition.
2. `foundation/foundation-primitives.mjs`
   Machine-readable foundation contract.
3. `custom-semantic-tokens.mjs`
   Chakra-compatible semantic color layer.
4. Component recipes
   Button, Input, Alert, Card, Dialog, and other component-level mappings.
5. Figma documentation pages
   Foundation rules, semantic inventories, and component usage pages.

## What Was Extracted From `token.json`

- global color ramps
- font families and weights
- font sizes and line heights
- spacing and sizing scales
- border radii and border widths
- container widths and breakpoints
- shadows and focus ring effects
- many typography presets

## What Should Live In Foundation Instead

These should no longer rely on `token.json` alone:

- final semantic aliases such as `fg.muted`, `bg.panel`, `border.error`
- component recipe decisions such as `Button.solid.bg`
- Figma communication pages and usage guidance

Those should live in higher layers.

## Short Conclusion

Treat this `foundation` folder as the foundation base.

Treat [foundation-primitives.mjs](./foundation-primitives.mjs) as the executable mirror of the foundation base.

Treat [custom-semantic-tokens.mjs](../custom-semantic-tokens.mjs) as the semantic color layer.

Treat `token.json` as an import/export compatibility artifact.

Treat [recipes/component-recipes.mjs](../recipes/component-recipes.mjs) and Figma pages as the communication and implementation layers built on top.

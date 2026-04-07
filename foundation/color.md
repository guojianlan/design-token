# Color Foundation

## Scope

This document records the color foundation.

It was initially extracted from the current [token.json](../token.json), but this document should be treated as the ongoing explanation layer.

## Global Color Ramps

The imported token snapshot contained full or near-full global ramps for:

- `gray`
- `red`
- `pink`
- `purple`
- `cyan`
- `blue`
- `teal`
- `green`
- `orange`
- `yellow`
- `purpleBlue`
- `whiteAlpha`
- `blackAlpha`

This is the real color foundation.

These ramps should remain the lowest color layer in the system.

## Existing Product-Level Semantic Signals

On top of `global`, the imported token snapshot also contained semantic-like groups in what we will describe as:

- `Theme V0`
- `Theme V1`

Important groups already present:

- `bg`
- `border`
- `text`
- `fg`
- `primary`
- `secondary`
- palette groups such as `blue`, `green`, `orange`, `purple`, `gray`

## Useful Existing Patterns

### Background roles

Examples already exist in the imported `Theme V0.bg` and `Theme V1.bg` groups:

- `base`
- `subtle`
- `muted`
- `emphasized`
- `inverted`
- `panel`
- `error`
- `warning`
- `success`
- `info`

This is already close to the semantic structure we want.

### Border roles

Examples already exist in:

- `Theme V0.border`
- `Theme V1.border`

Common roles:

- `base`
- `subtle`
- `muted`
- `emphasized`
- `inverted`
- feedback roles such as `error`, `warning`, `success`, `info`

### Foreground roles

Both `text` and `fg` appear in the file.

Recommended interpretation:

- `fg` is the better long-term semantic direction
- legacy `text.*` values should gradually migrate to `fg.*`

## Brand Palettes

The current imported theme data already shows a brand distinction:

- `Theme V0.primary`
- `Theme V0.secondary`
- `Theme V1.primary`
- `Theme V1.secondary`

Observed pattern:

- `primary` is currently yellow-based
- `secondary` is currently purpleBlue or blue-based depending on version

That means the product already thinks in terms of brand roles, not only raw ramp names.

## Recommendation

Keep this split:

1. Global ramps in the foundation primitive layer
2. Brand semantic roles in semantic tokens
3. Component usage in recipes

In practice:

- raw ramp: `global.blue.600`
- semantic role: `secondary.solid`
- component usage: `Button.secondary.bg`

## Color Authoring Rule

When changing brand color direction, prefer this process:

1. choose a seed color
2. generate a full scale
3. map it into semantic palette slots

This is already supported by [custom-semantic-tokens.mjs](../custom-semantic-tokens.mjs).

## Cross References

- [semantic-bridge.md](./semantic-bridge.md)
- [custom-semantic-tokens.mjs](../custom-semantic-tokens.mjs)
- [custom-semantic-tokens.md](../custom-semantic-tokens.md)

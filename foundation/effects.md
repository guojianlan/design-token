# Effects Foundation

## Scope

This document records effect-related tokens.

It was initially extracted from the current [token.json](../token.json), but this document should be treated as the long-term readable base.

## Shadows

The file already includes two shadow sets:

- `Theme V0.Shadows.Shadows light`
- `Theme V0.Shadows.Shadows dark`

Available sizes include:

- `xs`
- `sm`
- `md`
- `lg`
- `xl`
- `2xl`
- `inner`
- `inset`

This is a good structure because:

- light and dark need different shadow behavior
- normal elevation and inset behavior are both represented

## Focus Rings

The file also includes dedicated focus ring effect tokens in:

- `Theme V0.FocusRing`
- `Theme V1.FocusRing`

Examples:

- `yellow`
- `Orange`
- `teal`
- `blue`
- `pink`
- `purple`

These are effect-level tokens, not just color values. They already express a multi-layer ring pattern.

## Opacity

Global opacity primitives are also present:

- `1_0`
- `0_9`
- `0_8`
- `0_7`
- through lower-opacity values

These should support:

- overlays
- disabled states
- muted UI treatments
- effect composition

## Gradients

The token file also contains gradient presets such as:

- `gradientBrand`
- `gradientBlueToPink`
- `gradientBlueToPurple`

Recommended usage:

- brand pages
- hero sections
- editorial or showcase surfaces

Avoid pushing gradients into core semantic UI roles unless the brand explicitly needs them there.

## Recommendation

Keep effects in their own foundation category:

- shadows
- focus rings
- opacity
- gradients

Then let semantic or component layers reference them when needed.

## Cross References

- [semantic-bridge.md](./semantic-bridge.md)
- [custom-semantic-tokens.md](../custom-semantic-tokens.md)

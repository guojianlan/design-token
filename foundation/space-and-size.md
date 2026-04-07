# Space And Size Foundation

## Scope

This document records spacing, sizing, radius, and border-size primitives.

It was initially extracted from the current [token.json](../token.json), but this document should be treated as the long-term readable base.

## Spacing

`global.Spacing` is the main spacing scale.

It is mostly based on a 4px rhythm and includes:

- standard values such as `4`, `8`, `12`, `16`, `20`, `24`
- larger layout spacing values such as `96`, `128`, `160`, `192`
- half-step values such as `0_5`, `1_5`, `2_5`, `3_5`, `4_5`
- a few special values such as `19_5`
- negative spacing values such as `-18`, `-24`

Recommended usage:

- use `Spacing` for gaps, paddings, offsets, and layout rhythm
- avoid inventing one-off spacing values unless they are promoted back into the scale

## Size

`global.Size` is the general sizing scale.

It covers:

- small UI dimensions
- medium control sizes
- larger layout blocks
- a few custom values such as `33`, `47`, `69_5`, `77_5`

Recommended usage:

- use `Size` for widths, heights, icon boxes, and fixed component dimensions
- use `Spacing` for relational distance between elements

## Large Sizes

`global["Large Sizes"]` gives preset large containers and media blocks.

Examples:

- `224`
- `320`
- `512`
- `768`
- `1024`
- `1280`
- `1440`

Recommended usage:

- use these for large panels, artboards, preview blocks, and component showcase widths

## Viewport Height

`global["Viewport Height"]` defines height presets tied to percentage intent:

- `sm`
- `md`
- `lg`
- `xl`
- `full`

These represent approximate height targets such as:

- 30%
- 50%
- 80%
- 95%
- 100%

Recommended usage:

- hero sections
- viewport-based cards
- slide-like page sections

## Border Radius

`global.Radii.Global_tokens` is the radius scale.

Important values:

- `sm = 4`
- `md = 6`
- `lg = 8`
- `xl = 10`
- `2xl = 12`
- `3xl = 16`
- `3_5xl = 20`
- `full = 9999`

This aligns well with the rules you described for:

- buttons
- inputs
- cards
- dialogs

## Border Width

`global.Borders` gives width primitives:

- `xs = 0.5`
- `sm = 1`
- `md = 2`
- `lg = 4`
- `xl = 6`

Recommended usage:

- `sm` for normal borders
- `md` for stronger outlines and focus-adjacent strokes
- `xs` only for subtle separator or hairline needs

## Recommendation

Use this base split:

- `Spacing` for relationship and rhythm
- `Size` for component dimension
- `Large Sizes` for large blocks
- `Radii` for shape language
- `Borders` for stroke thickness

## Cross References

- [layout.md](./layout.md)
- [semantic-bridge.md](./semantic-bridge.md)

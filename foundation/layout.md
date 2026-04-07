# Layout Foundation

## Scope

This document records layout-related primitives and responsive structure.

It was initially extracted from the current [token.json](../token.json), but this document should be treated as the long-term readable base.

## Breakpoints

Global breakpoints already exist:

- `md = 768px`
- `xl = 1280px`
- `2xl = 1536px`

These form a simple and workable responsive model:

1. below `768px`
2. `768px` to `1279px`
3. `1280px` and above

## Containers

Global container widths already exist:

- `Container.md = 996px`
- `Container.lg = 1376px`
- `Container.xl = 1536px`

These are good foundation tokens for:

- prose width
- content max width
- desktop page shells
- component showcase widths

## Product-Level Container Rules

`Theme V1` already adds a clearer responsive container layer:

- `Container.proseWidth -> {Container.md}`
- `Container.maxWidth -> {Container.xl}`

It also includes side padding presets:

- `container.mobile.horizontal -> {Spacing.6}`
- `container.desktop.horizontal -> {Spacing.12}`

That maps well to the layout guidance you shared:

- mobile smaller horizontal padding
- tablet/desktop larger padding
- container width separated from viewport width

## Responsive Typography Mapping

`Theme V1.desktop`, `Theme V1.tablet`, and `Theme V1.mobile` already show an important pattern:

- the same semantic text role can map to different font sizes per breakpoint

This is exactly the right design-to-code pattern for layout-sensitive typography.

## Recommended Layout Model

Use this structure:

1. global breakpoints
2. global containers
3. container padding tokens
4. responsive typography mappings
5. page-template rules in Figma docs

## What Belongs Here

- breakpoints
- max widths
- prose width
- container padding
- viewport-based sizing
- responsive role mapping

## What Does Not Belong Here

- semantic colors
- component states
- page-specific visual examples

Those belong in other layers.

## Cross References

- [space-and-size.md](./space-and-size.md)
- [typography.md](./typography.md)
- [semantic-bridge.md](./semantic-bridge.md)

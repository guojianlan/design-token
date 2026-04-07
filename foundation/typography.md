# Typography Foundation

## Scope

This document records the typography foundation.

It was initially extracted from the current [token.json](../token.json), but this document should be treated as the readable base going forward.

## Primitive Typography Tokens

The file already includes the key primitive sets:

- `fonts`
- `fontWeights`
- `fontSizes`
- `lineHeights`
- `letterSpacings`

## Font Families

Observed font families include:

- `Source Serif 4`
- `Open Sans`
- `Poppins`
- `Figtree`

Practical interpretation:

- serif family for display or editorial title usage
- Figtree or Open Sans for product body and interface reading
- Poppins or similar brand-display usage in some title contexts

## Font Size Scale

The size system is already rich enough for both product UI and brand pages.

Examples include:

- `xs = 12`
- `sm = 14`
- `md = 16`
- `lg = 18`
- `xl = 20`
- `2xl = 24`
- larger display values up to `7xl`

## Line Height Scale

The file includes a matching line-height scale, which is important because it keeps typography portable between design and code.

Examples:

- `xs = 16`
- `sm = 20`
- `md = 24`
- `lg = 28`
- `xl = 30`
- `2xl = 32`
- larger title values up to `7xl = 92`

## Letter Spacing

The file includes:

- `tighter`
- `tight`
- `wide`
- `wider`
- `widest`

These should be used only when typography role needs it, especially:

- all-caps labels
- display headlines
- dense UI labels needing tighter fit

## Existing Typography Recipes

The imported token snapshot already contained many typography tokens in what we will describe as:

- `Theme V0.title`
- `Theme V0.body`
- `Theme V1.title`
- `Theme V1.body`
- `Theme V1.desktop`
- `Theme V1.tablet`
- `Theme V1.mobile`

This is important because the file is not only primitive; it already contains responsive typography presets.

## Recommended Interpretation

Split typography into three layers:

1. Primitive layer
   `fonts`, `fontWeights`, `fontSizes`, `lineHeights`, `letterSpacings`
2. Role layer
   `title`, `body`, `number`, or other semantic text roles
3. Responsive layer
   `desktop`, `tablet`, `mobile`

## Suggested Design-System Meaning

- title families should support brand and editorial emphasis
- body families should prioritize UI readability
- responsive typography should map the same semantic role across breakpoints

## Recommendation

Keep the foundation layer as the long-term source for:

- type primitives
- role-level typography tokens
- responsive text mappings

If you later need stronger semantic naming, add it as a bridge layer rather than flattening all typography back into primitive values.

## Cross References

- [layout.md](./layout.md)
- [semantic-bridge.md](./semantic-bridge.md)

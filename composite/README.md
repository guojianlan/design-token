# Composite Layer

## Purpose

The composite layer sits between:

- low-level components
- page blocks

It exists for stable structures that are too large to remain single components
but too reusable to be rewritten inside every page block.

Examples:

- `Header`
- `Footer`
- `Hero`
- `LogoCloud`
- `FeatureCardGrid`
- `FAQAccordion`
- `CTASection`

## Why This Layer Exists

Without a composite layer, page blocks become overloaded.

They end up repeating the same ideas:

- how a footer works
- how a hero should be grouped
- how FAQ rows are composed
- how CTA sections are arranged

That creates drift between pages and makes it harder to reuse design decisions.

## What Belongs Here

- stable combinations of existing components
- reusable structures with meaningful variants
- shells such as `Header` and `Footer`
- repeated content structures such as `FAQAccordion`

## Catalog Rule

When composites are presented in Figma, they should not be arranged as an
unstructured long stack.

They should be classified by page function first:

- `Shells`
  Persistent page framing structures such as `Header` and `Footer`
- `Conversion`
  Opening or closing conversion structures such as `Hero` and `CTASection`
- `Content & Trust`
  Mid-page support structures such as `LogoCloud`, `FeatureCardGrid`, and `FAQSection`

The Figma page should also separate:

- review catalog
  compact previews, role explanation, usage rule, and variant summary
- source assets
  the raw reusable components and component sets grouped by the same taxonomy

This keeps the page useful both for discussion and for direct reuse.

Prefer shallow hierarchy in the source area:

- category section
- asset label
- component set

Avoid adding extra explanatory wrappers if they make it harder to reach the
actual asset node in the Layers panel.

## Source Wrapper Rule

For source assets, grouping alone is not enough.

Each composite should be shown inside a reusable display wrapper similar to the
Chakra kit component pages:

- title area
  component name, short role description, and variant summary
- stage area
  a bounded preview surface that contains the raw component or component set

That means source assets should not be dropped directly into a category group as
bare nodes.

They should be wrapped so future contributors can immediately understand:

- what the asset is
- what variants it owns
- where the visual stage begins and ends

## Modeling Rule

When a composite has meaningful same-class variations, it should be modeled as a
`component set`, not left as a loose single component on the page.

That means:

- stable alternatives should become variant options such as `type=standard`,
  `type=quiet`, or `type=compact`
- key editable copy should be exposed as `TEXT` properties where useful
- meaningful visibility toggles should be exposed as `BOOLEAN` properties where useful

This keeps the composite layer closer to how mature design-system libraries such
as Chakra present reusable assets: grouped, inspectable, and configurable.

## What Does Not Belong Here

- low-level single components
- raw semantic tokens
- highly custom, one-off narrative sections

Those either belong lower in the system or should remain at the block layer until
they prove reusable enough to become composites.

## Cross References

- [component-recipes.mjs](../recipes/component-recipes.mjs)
- [composite-recipes.mjs](./composite-recipes.mjs)
- [page-blocks.mjs](../page/page-blocks.mjs)

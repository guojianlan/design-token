# Page Schema Contract

## Purpose

This layer turns page planning into stable input fields.

It sits between:

- prompt-driven planning
- placeholder copy in Figma
- future code generation and page assembly

The schema is not the page design itself.

It is the reusable content contract for a page.

## Why This Layer Exists

Without a schema layer, the system has two recurring problems:

- page planning is flexible, but each generated page still risks inventing a new input shape
- Figma placeholders are readable, but not yet formal enough to drive code or content systems directly

The schema layer fixes that by making fields explicit.

## What This Layer Owns

- page-level metadata such as goal, audience, primary action, SEO priority, and GEO scope
- block-level content fields such as `hero.title`, `faq.items`, and `cta.primaryActionLabel`
- the mapping between placeholder copy and reusable page fields

## What This Layer Does Not Own

- final visual layout decisions
- semantic token definitions
- component behavior
- whether a block must always appear

Those still belong to the lower layers and to prompt-driven planning.

## Relationship To Other Layers

1. `foundation`
   Primitive values and layout rules.
2. `semantic`
   Stable UI meaning.
3. `components`
   Atomic interaction units.
4. `composites`
   Stable repeated multi-component structures.
5. `blocks`
   Flexible page planning vocabulary.
6. `schema`
   Stable input fields for reusable pages.
7. `templates`
   Saved outcomes and examples built from those fields.

## Placeholder To Schema Mapping

Examples:

- `[Product Name]` -> `header.brand`, `footer.brand`
- `[Core Value Proposition]` -> `hero.title`
- `[Primary CTA]` -> `hero.primaryActionLabel`, `cta.primaryActionLabel`
- `[Section value statement]` -> `featureGrid.title`
- `[FAQ Question 1]` -> `faq.items[0].question`
- `[FAQ Answer 1]` -> `faq.items[0].answer`

This is the key bridge from readable Figma placeholders to machine-usable page
inputs.

## Current Output

See [page-schema.mjs](./page-schema.mjs).

That file currently defines:

- shared block field schemas
- `saasLandingPage`
- `conversionCampaignPage`

## How To Use

1. Start with the page brief.
2. Use `page/page-blocks.mjs` to choose candidate blocks.
3. Confirm the page type and required follow-up questions.
4. Fill the schema fields instead of writing freeform section content too early.
5. Use those fields to:
   code generation
   Figma instance editing
   template capture
   later CMS or content-model mapping

## Example

For a SaaS landing page:

- `hero.title` = `[Core Value Proposition]`
- `hero.body` = `[One-sentence supporting message that explains the value and outcome.]`
- `socialProof.label` = `[Trust Signal Label]`
- `cta.title` = `[Primary conversion message]`

## Next Evolution

This layer is the precursor to:

- page JSON input files
- CMS field mapping
- automatic Figma instance population
- automatic code page generation from one shared source

## Cross References

- [page-blocks.mjs](./page-blocks.mjs)
- [page-workflow.md](./page-workflow.md)
- [templates/README.md](../templates/README.md)
- [placeholder-copy-protocol.md](../docs/placeholder-copy-protocol.md)

# Templates

## Purpose

Templates are not the first source of truth.

Templates are captured outcomes from successful planning conversations.

That means a template should preserve:

- the page goal
- the recommended block order
- the reason each block exists
- the SEO, accessibility, and GEO considerations
- the follow-up questions that mattered

## Placeholder Copy Rule

Templates should not default to a real business theme.

Their default copy should use placeholder content such as:

- `[Product Name]`
- `[Core Value Proposition]`
- `[Primary CTA]`
- `[Feature Title]`
- `[FAQ Question]`

This keeps the template reusable across products and makes later mapping to
code props, CMS fields, or prompt variables much easier.

See [docs/placeholder-copy-protocol.md](../docs/placeholder-copy-protocol.md).

## Schema Relationship

Templates should now be read together with the page schema layer.

That means:

- the template explains the page logic
- the schema defines the reusable input fields
- the placeholder protocol defines how those fields appear in Figma

See:

- [page-schema.mjs](../page/page-schema.mjs)
- [page-schema-contract.md](../page/page-schema-contract.md)

## Relationship To Other Layers

- `foundation` defines the primitive system
- `semantic` defines UI meaning
- `recipes` define component behavior
- `page/page-blocks.mjs` defines block vocabulary
- `templates/` records useful compositions of those blocks

## How To Use

1. Start with the user's page brief.
2. Consult `page/page-blocks.mjs`.
3. Assemble a candidate block flow.
4. Ask only the most useful follow-up questions.
5. Save the confirmed result here as a template.

## Current Templates

- [saas-landing-page.md](./saas-landing-page.md)
- [conversion-campaign-page.md](./conversion-campaign-page.md)

# Placeholder Copy Protocol

## Purpose

Template pages, composite previews, and reusable Figma assets should not default
to a real business theme.

They should default to placeholder copy that is:

- neutral
- structurally meaningful
- easy to replace
- easy to map to design and code

This keeps the system reusable across different products, industries, and page
types.

## Why

If a reusable system ships with a specific brand or niche baked into the
default copy, three problems appear quickly:

- teams start assuming the system only fits that type of product
- design review gets distracted by the example business instead of the system
- later design-to-code automation inherits accidental business bias

Placeholder copy avoids that drift.

## Rule

Use placeholder copy by default in:

- Figma composite source assets
- Figma template pages
- wireframes and review catalog previews
- example prompts that describe workflow

Do not use:

- real product names
- accidental brand names
- highly specific industries unless the file is intentionally a domain template

## Placeholder Format

Prefer bracket-based tokens because they are visible in design and easy to map
in prompts or code generation.

Recommended examples:

- `[Product Name]`
- `[Core Value Proposition]`
- `[Primary CTA]`
- `[Secondary CTA]`
- `[Support Proof]`
- `[Feature Title]`
- `[Feature Description]`
- `[Audience Segment]`
- `[FAQ Question]`
- `[FAQ Answer]`
- `[Footer Brand Summary]`

## Copy Guidance

Good placeholder copy should still preserve layout intent.

That means:

- headings should look like headings
- body copy should look like body copy
- CTA labels should look actionable
- proof labels should look like trust signals
- FAQ items should look like real objections

Do not replace everything with `Lorem ipsum`.

Use placeholders when the slot itself matters.

Use light neutral helper text when the sentence shape matters more than the
exact content.

## Recommended Pattern By Layer

### Composite Layer

Composite defaults should describe slot purpose, not business theme.

Examples:

- `Hero.Title` -> `[Core Value Proposition]`
- `Hero.Body` -> `[One-sentence supporting message that explains the value]`
- `Header.Brand` -> `[Product Name]`
- `CTASection.Title` -> `[Primary conversion message]`
- `Footer.Brand Copy` -> `[Footer Brand Summary]`

### Template Layer

Templates can combine placeholders with a few neutral structural sentences.

Examples:

- `[Audience Segment] can use [Product Name] to achieve [Outcome].`
- `Used by [Customer Type], [Customer Type], and [Customer Type].`
- `Choose [Primary CTA] when the page goal is direct conversion.`

### Workflow Examples

Prompt examples should stay generic unless the user is explicitly exploring a
verticalized template.

Preferred:

- `Make a landing page for a B2B SaaS product focused on SEO and free trial conversion.`

Avoid:

- `Make a landing page for an AI presentation tool...`

## Design To Code Value

This protocol makes the system more stable for:

- design-to-code mapping
- code-to-design generation
- template reuse across projects
- prompt-driven page planning

Because placeholders expose intent directly, they are easier to convert into:

- CMS fields
- component props
- page schema fields
- AI prompt variables

## Cross References

- [README.md](../README.md)
- [page/page-workflow.md](../page/page-workflow.md)
- [templates/README.md](../templates/README.md)
- [docs/why-how-use.md](./why-how-use.md)

# Design-Driven Development Engine

## Purpose

This repository is no longer only a token snapshot workspace.

It is being shaped into a design-driven development engine, which means:

- foundation rules can guide design decisions
- semantic tokens can guide component decisions
- component recipes can guide page assembly
- code and Figma can stay aligned through the same naming contract

## Source Of Truth Ladder

Use the repository in this order:

1. [foundation/README.md](./foundation/README.md)
   Human-readable foundation explanation layer.
2. [foundation/foundation-primitives.mjs](./foundation/foundation-primitives.mjs)
   Machine-readable foundation contract.
3. [custom-semantic-tokens.mjs](./custom-semantic-tokens.mjs)
   Machine-readable semantic token layer.
4. [recipes/component-recipes.mjs](./recipes/component-recipes.mjs)
   Component contract layer.
5. [composite/composite-recipes.mjs](./composite/composite-recipes.mjs)
   Composite layer for reusable multi-component structures.
6. [page/page-blocks.mjs](./page/page-blocks.mjs)
   Flexible page block registry and archetype suggestions.
7. [page/page-schema.mjs](./page/page-schema.mjs)
   Machine-readable page input contract for reusable templates.
8. [page/page-schema-contract.md](./page/page-schema-contract.md)
   Human-readable explanation of the page schema layer.
9. [page/page-workflow.md](./page/page-workflow.md)
   Conversation-driven page planning workflow.
10. [templates/README.md](./templates/README.md)
   Captured page templates from successful planning conversations.
11. [docs/placeholder-copy-protocol.md](./docs/placeholder-copy-protocol.md)
   Neutral placeholder content contract for Figma and template reuse.
12. [docs/layer-boundaries.md](./docs/layer-boundaries.md)
   Defines what is library-agnostic and what is Chakra-specific.
13. [docs/component-layer-gap-audit.md](./docs/component-layer-gap-audit.md)
   Current component coverage, missing components, and implementation plan.
14. [docs/component-layer-execution-plan.md](./docs/component-layer-execution-plan.md)
   Executable milestone plan for component delivery, validation, and repair.
15. [docs/roadmap.md](./docs/roadmap.md)
   Current stage, next stages, and milestone goals.
16. [docs/why-how-use.md](./docs/why-how-use.md)
   Rationale and system usage summary.
17. [docs/conversation-record.md](./docs/conversation-record.md)
   Decision journal of the confirmed collaboration process.
18. Figma pages and component libraries
   Communication and authoring layer.

## Why This Matters

If the repo stops at color and spacing docs, it is only a design explanation system.

If the repo also contains semantic tokens, component recipes, and validation, it becomes a reusable engine for:

- design to code
- code to design
- MCP-based component generation
- page construction from shared rules
- screen-generation planning

## Current Contract

### Foundation

The `foundation` folder defines the stable primitives:

- color ramps and brand seeds
- spacing and control sizes
- radii and border widths
- typography primitives and text roles
- breakpoints, containers, and layout padding
- shadows, focus-ring widths, opacity, and gradients

### Semantic

The semantic layer provides shared UI meaning:

- `bg.*`
- `fg.*`
- `border.*`
- `primary.*`
- `secondary.*`
- `info.*`
- `success.*`
- `warning.*`
- `danger.*`

This layer should stay reusable above any one component library.

### Library Boundary

The system should be read as:

- library-agnostic at the `foundation`, `semantic`, `composite`, `page`, and
  template layers
- Chakra-aware at the current implementation mapping layer

Today this means:

- Chakra UI v3 is the active first adapter
- the lower layers are not meant to be locked to Chakra forever
- `recipes/component-recipes.mjs` currently mixes generic component contract
  work with Chakra-specific mapping

Use [docs/layer-boundaries.md](./docs/layer-boundaries.md)
as the authority for this boundary.

### Component Recipes

The recipe layer now defines the first implementation contract for:

- `Button`
- `Input`
- `Textarea`
- `Select`
- `Checkbox`
- `RadioGroup`
- `Switch`
- `Alert`
- `Badge`
- `Card`
- `Dialog`
- `Tabs`
- `Accordion`

These recipes are where component-only decisions should live:

- variant mapping
- size mapping
- state mapping
- palette usage
- focus ring usage
- surface and elevation choices

Current coverage and the missing component plan are tracked in
[docs/component-layer-gap-audit.md](./docs/component-layer-gap-audit.md).

The current executable implementation plan is tracked in
[docs/component-layer-execution-plan.md](./docs/component-layer-execution-plan.md).

### Composite Recipes

The composite layer now covers repeated multi-component structures such as:

- `Header`
- `Footer`
- `Hero`
- `LogoCloud`
- `FeatureCardGrid`
- `FAQAccordion`
- `CTASection`

This layer keeps repeated page structures reusable without forcing every block to redefine them.

### Page Blocks

The page layer now acts as a flexible block registry rather than a rigid page contract.

It defines:

- reusable block vocabulary
- when each block should be added or skipped
- recommended components and semantics
- SEO, accessibility, and GEO checks
- archetype suggestions for common page families

This keeps more freedom in the prompt while still giving the system guardrails.

### Templates

Templates now represent captured outcomes from successful conversations.

They are not the first source of truth.

They are reusable page patterns built from the block registry.

### Page Schema

The page schema layer turns placeholder copy and block planning into a stable
input contract.

It is the bridge between:

- prompt planning
- Figma template instances
- future code generation

Use [page/page-schema.mjs](./page/page-schema.mjs)
and [page/page-schema-contract.md](./page/page-schema-contract.md)
when a page should become reusable instead of staying a one-off conversation.

## Placeholder Content Rule

Reusable Figma assets and templates should use neutral placeholder copy by
default instead of inheriting an accidental product example.

Use [docs/placeholder-copy-protocol.md](./docs/placeholder-copy-protocol.md)
when deciding what copy belongs in composite defaults, template pages, and
workflow examples.

## Authoring Rules

Promote design decisions upward only when they repeat:

- raw values belong in foundation
- shared UI meaning belongs in semantic tokens
- component-only rules belong in component recipes
- stable repeated groups belong in composites before they become page blocks
- page composition belongs in page blocks, prompt planning, and captured templates

Do not put component names into the root semantic layer too early.

Do not make pages directly from raw color ramps if a semantic token already exists.

## Validation

Use the validation script to check whether component recipes, composite recipes, and page definitions reference valid foundation, semantic, component, composite, and page-block paths:

```bash
node ./scripts/validate-design-system.mjs
```

This is the first lightweight guardrail against design/code drift.

## Current Figma Delivery

The Figma file now contains three distinct delivery surfaces:

- `theme-custom`
  Semantic token presentation layer aligned with the custom token strategy.
- `Composites`
  Composite asset layer plus a readable catalog for review and discussion.
- `Templates`
  Planning frames, wireframes, and the first composite-driven landing template.

This matters because the repository is no longer only describing the system in
Markdown and `.mjs` files.

It now also has a Figma-side expression of:

- semantic token communication
- composite asset reuse
- page template assembly

## Next Step

The next major layer to add is the sync and governance layer:

- Figma page templates built from the block registry and templates
- code export and import rules for recipes, page blocks, and templates
- composite and shell governance for repeated page structures
- accessibility checks for contrast and state behavior
- change logs and versioning for foundation, semantic, recipe, and page layers

## Skill Drafts

The repository now also includes early reusable skill drafts for future cross-project use:

- [skill-drafts/design-system-page-planner/SKILL.md](./skill-drafts/design-system-page-planner/SKILL.md)
- [skill-drafts/design-system-template-capture/SKILL.md](./skill-drafts/design-system-template-capture/SKILL.md)

Once those are in place, the repo can move from an internal engine skeleton to a stable production workflow.

## Roadmap

Use [docs/roadmap.md](./docs/roadmap.md)
as the current project map so new work is attached to a stage instead of
expanding into unrelated goals every turn.

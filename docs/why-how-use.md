# Why How Use

## Why

This repository is being built so design can guide page creation and development
instead of relying on ad-hoc one-off decisions.

The core reason for the system is:

- foundation keeps primitive rules stable
- semantic tokens keep UI meaning stable
- components keep interaction behavior stable
- composites keep repeated section structures stable
- blocks keep business page planning flexible
- templates preserve successful outcomes

This structure helps both designers and developers argue from the same system
instead of from taste or memory.

## How

The system works in layers:

1. `foundation`
   Base materials such as spacing, type, radius, layout, and effect primitives.
2. `semantic`
   Shared UI meaning such as `bg.panel`, `fg.muted`, and `primary.solid`.
3. `components`
   Atomic or near-atomic UI units such as `Button`, `Input`, and `Card`.
4. `composites`
   Reusable groups such as `Header`, `Footer`, `Hero`, and `FAQAccordion`.
5. `blocks`
   Business page building units selected through prompt and conversation.
6. `schema`
   Stable page input fields mapped from placeholders and blocks.
7. `templates`
   Saved outcomes from successful page-planning conversations.

The model should not jump directly from raw foundation values to a final page.

It should move through these layers in order.

## Library Boundary

Not every layer should be treated as Chakra-specific.

The intended boundary is:

- `foundation` and `semantic` are library-agnostic
- `components` should preserve design intent above any one library
- Chakra UI v3 is the current first implementation adapter
- composites, page schema, and templates should remain reusable above Chakra

At the moment, `recipes/component-recipes.mjs` still combines component intent
and Chakra-specific mapping in one file.

That is acceptable for the current stage, but it should be understood as a
current implementation shortcut, not the permanent conceptual model.

See [layer-boundaries.md](./layer-boundaries.md).

## Use

Use the system like this:

1. Start with a one-sentence page brief.
2. Use the block registry to recommend a page flow.
3. Use follow-up questions only when they materially affect the page.
4. Build the page from composites and components, not from one-off section drawings.
5. Capture the result as a template if it proves reusable.

When the page is meant to be reused, also define or reuse the page schema so
the same page can later drive both Figma and code from one content contract.

## Figma Delivery Rule

When a reusable composite already exists, the Figma page should instantiate that
composite instead of redrawing the section from scratch.

That means:

- catalog pages should show the composite clearly enough for review
- template pages should use those composite instances directly
- loose wireframes are only a transition step, not the final delivery format
- composite catalog pages should classify assets by page function before showing previews
- raw source assets should be grouped separately from compact review previews
- raw source assets should also use a display wrapper with title and bounded stage, not appear as bare component nodes
- composites with meaningful same-class variations should be modeled as component sets with variant and editable properties
- source hierarchy should stay shallow enough that the component set remains easy to reach directly in Layers
- default example copy should use placeholder content instead of a real product theme

See [placeholder-copy-protocol.md](./placeholder-copy-protocol.md).

## Design Philosophy

The system is intentionally not fully rigid.

The block layer should preserve model freedom.

The lower layers should preserve system consistency.

That means:

- `foundation`, `semantic`, `components`, and `composites` should be relatively stable
- `blocks` and templates should remain more flexible

## Collaboration Principle

The system should not be justified by authority.

It should be justified by:

- reuse
- clarity
- speed
- maintainability
- better design-to-code alignment

If a layer creates more confusion than leverage, it should be revised.

# Semantic Bridge

## Purpose

This document explains how the workspace should connect:

- the `foundation` documents in this folder
- [token.json](../token.json)
- [custom-semantic-tokens.mjs](../custom-semantic-tokens.mjs)
- [custom-semantic-tokens.md](../custom-semantic-tokens.md)
- [foundation/foundation-primitives.mjs](./foundation-primitives.mjs)
- [recipes/component-recipes.mjs](../recipes/component-recipes.mjs)

## Recommended Architecture

### Layer 1: Foundation

Owned by the `foundation/*.md` documents in this folder and mirrored by [foundation-primitives.mjs](./foundation-primitives.mjs).

The current [token.json](../token.json) was only the import snapshot used to derive this layer.

Includes:

- color ramps
- spacing
- sizing
- radii
- border widths
- typography primitives
- breakpoints
- containers
- shadows
- focus rings

### Layer 2: Semantic

Owned by [custom-semantic-tokens.mjs](../custom-semantic-tokens.mjs).

Includes:

- `bg.*`
- `fg.*`
- `border.*`
- `primary.*`
- `secondary.*`
- `info.*`
- `success.*`
- `warning.*`
- `danger.*`

This is the layer code and Figma should usually consume first.

### Layer 3: Component Recipes

Now started in [recipes/component-recipes.mjs](../recipes/component-recipes.mjs).

Examples:

- `Button.solid.bg -> primary.solid`
- `Button.secondary.bg -> secondary.solid`
- `Input.focus.ring -> primary.focusRing`
- `Card.bg -> bg.panel`
- `Alert.warning.border -> border.warning`

### Layer 4: Page Blocks And Templates

Owned by:

- [page/page-blocks.mjs](../page/page-blocks.mjs)
- [page/page-workflow.md](../page/page-workflow.md)
- [templates/README.md](../templates/README.md)

This layer should stay intentionally weaker than the component layer.

It should provide:

1. reusable block vocabulary
2. conversation workflow
3. captured reusable templates

## Design To Code

Recommended path:

1. design uses semantic variables
2. components consume semantic tokens
3. code implements the same semantic names
4. foundation primitives stay stable underneath

## Code To Design

Recommended path:

1. code exports semantic and component token meaning
2. Figma variables mirror semantic tokens
3. foundation pages explain the underlying primitives
4. page-generation tools consume components and blocks, not raw ramps

## What Already Exists

The imported token snapshot already contained some semantic-like groups in what we will describe as `Theme V0` and `Theme V1`, especially:

- `bg`
- `border`
- `fg`
- `text`
- `primary`
- `secondary`

That means the bridge is not theoretical; it is already partially present.

## What We Should Keep Clear

- `secondary` brand palette is not the same as secondary text
- `fg.muted` and `fg.subtle` should handle lower-emphasis text roles
- brand palette changes should ideally come from seed generation, not hand-editing every slot
- component-specific tokens should not pollute the root semantic layer too early

## Practical Mapping

- `global.blue.600` -> foundation color
- `secondary.solid` -> semantic alias
- `Button.secondary.bg` -> component recipe
- Figma foundation page -> communication layer

## Page Block Layer

The flexible page layer now starts in [page/page-blocks.mjs](../page/page-blocks.mjs).

It defines how:

1. page prompts select from reusable blocks
2. page blocks consume component recipes
3. final compositions get captured as templates

## Recommended Next Step

After the page block layer, the next useful layer is sync governance:

1. Figma page templates that mirror the contracts
2. validation for contrast and interaction states
3. change tracking across foundation, semantic, recipe, and page layers

That will complete the first production-ready loop.

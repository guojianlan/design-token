# Component Layer Gap Audit

## Purpose

This document defines the current state of the component layer, the missing
coverage, the implementation priority, and the completion criteria.

It exists so component work can be executed as a planned system effort instead
of being filled in ad hoc.

For milestone execution, validation, and repair handling, use
[component-layer-execution-plan.md](./component-layer-execution-plan.md) as the
primary implementation guide.

## Current Judgment

The component layer is still not finished, but it has now passed its first
usable contract milestone.

It is best described as:

- Priority 0 recipe coverage implemented
- validation-backed at the contract layer
- still incomplete at the Figma atomic component layer
- still incomplete for Priority 1 and Priority 2 expansion

## What Exists Today

Current component recipes are defined in
[recipes/component-recipes.mjs](../recipes/component-recipes.mjs).

### Existing Components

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

### What These Already Cover

- semantic token consumption
- Chakra UI v3-oriented palette mapping
- basic size and variant mapping
- state references such as `hover`, `active`, `disabled`, and `focusVisible`
- enough structure to support the current composite layer

### Why This Is Not Enough Yet

- the current set still does not cover Priority 1 and Priority 2 primitives
- component input contracts are still mixed together with Chakra-specific
  implementation mapping
- Figma atomic component pages have not yet been systematically derived from the
  component contract
- validation has started to cover component completeness, but Figma-side
  completeness is still pending

## Dependency Reality

Current page and composite work depends mostly on:

- `Button`
- `Card`
- `Dialog`
- `Alert`

That is why the page layer can move at all.

But a broader reusable library still needs core controls and data-display
primitives that are missing today.

## Gap Categories

### A. Core Form Controls

These are the first missing layer because they are used across product UI,
settings UI, auth, filtering, and many page forms.

- `Textarea`
- `Select`
- `Checkbox`
- `RadioGroup`
- `Switch`
- `Field`
- `Label`
- `HelperText`

### B. Core Navigation And Disclosure

These are needed to expand beyond simple landing-page assembly.

- `Tabs`
- `Accordion`
- `Menu`
- `Popover`
- `Tooltip`
- `Drawer`

### C. Status And Small UI Primitives

These give the system enough vocabulary for badges, metadata, and identity.

- `Badge`
- `Avatar`
- `Tag` or badge-like status chip
- `Spinner` or loading indicator
- `Skeleton`

### D. Data Display And Layout Primitives

These matter once pages become real application screens.

- `Table`
- `Stat`
- `EmptyState`
- `Divider`
- `List`

### E. Feedback And Confirmation Extensions

These improve flow coverage around actions and async states.

- `Toast` contract
- `Progress`
- `InlineError`
- `Banner`

## Priority Plan

### Priority 0

Goal:

- complete the minimum component layer required for reliable page assembly and
  practical product forms

Components:

- `Textarea`
- `Select`
- `Checkbox`
- `RadioGroup`
- `Switch`
- `Badge`
- `Tabs`
- `Accordion`

Why these first:

- they unlock real form, settings, filter, and FAQ-style patterns
- they are highly reusable in both marketing and product contexts
- they fit the current Chakra UI v3-first implementation direction

### Priority 1

Goal:

- complete the most common overlay, identity, and async primitives

Components:

- `Tooltip`
- `Popover`
- `Menu`
- `Avatar`
- `Spinner`
- `Skeleton`
- `Progress`

Why next:

- they round out common interaction patterns
- they are often needed once product flows and richer blocks appear

### Priority 2

Goal:

- support denser application surfaces and data-heavy pages

Components:

- `Table`
- `Stat`
- `EmptyState`
- `Divider`
- `List`
- `Banner`
- `Toast`

Why later:

- they are important, but they are not the first blockers for the current
  design-driven page workflow

## Definition Of Done

The component layer should be considered complete enough for the current stage
when all of these are true:

### 1. Coverage

- Priority 0 components are defined
- each component has an explicit component contract
- each component has a clear status of `done`, `usable`, or `planned`

### 2. Contract Quality

For each component we should define:

- purpose
- slots
- sizes
- variants
- states
- semantic token usage
- Chakra-specific implementation notes when needed

### 3. Figma Readiness

- each Priority 0 component has a corresponding atomic Figma component plan
- editable text and useful variant switches are exposed consistently
- naming is stable enough to support future schema-to-Figma mapping

### 4. Validation

- a component-level completeness check exists
- missing states or missing variants can be identified without manual guessing

### 5. Boundary Clarity

- reusable component intent is distinguishable from Chakra-specific mapping
- the team can later split adapter logic if another library becomes active

## Recommended Development Plan

For milestone execution, validation, and repair handling, use
[component-layer-execution-plan.md](./component-layer-execution-plan.md) as the
primary implementation guide.

### Phase 1

Name:

- Audit And Contract Stabilization

Deliverables:

- this gap audit
- normalized component structure expectations
- clear status tags for current and planned components

### Phase 2

Name:

- Priority 0 Component Contracts

Deliverables:

- `Textarea`
- `Select`
- `Checkbox`
- `RadioGroup`
- `Switch`
- `Badge`
- `Tabs`
- `Accordion`

For each one:

- add recipe contract
- map to semantic tokens
- define Chakra-first implementation notes

### Phase 3

Name:

- Figma Atomic Component Layer

Deliverables:

- Figma component page structure for Priority 0 components
- variant grouping and property exposure rules
- placeholder content rules for atomic examples

### Phase 4

Name:

- Component Validation

Deliverables:

- component completeness checklist
- script or structured validation extension
- missing variant/state reporting

### Phase 5

Name:

- Priority 1 Expansion

Deliverables:

- overlay and async primitives
- richer reusable interaction vocabulary

## Immediate Next Tasks

The recommended implementation order is:

1. create matching Figma atomic component specs for Priority 0
2. define Figma property exposure and naming rules for those atomic components
3. verify Priority 0 component coverage against likely page and product flows
4. begin Priority 1 expansion only after the atomic layer is stable

## Component Status Matrix

### Existing

| Component | Status | Notes |
|---|---|---|
| Button | usable | Good first pass, still mixed with Chakra mapping |
| Input | usable | Good first pass, but should later separate contract and adapter concerns |
| Textarea | usable | Priority 0 contract added and validated |
| Select | usable | Priority 0 contract added and validated |
| Checkbox | usable | Priority 0 contract added and validated |
| RadioGroup | usable | Priority 0 contract added and validated |
| Switch | usable | Priority 0 contract added and validated |
| Alert | usable | Good semantic status mapping |
| Badge | usable | Priority 0 contract added and validated |
| Card | usable | Good surface baseline |
| Dialog | usable | Good overlay baseline |
| Tabs | usable | Priority 0 contract added and validated |
| Accordion | usable | Priority 0 contract added and validated |

### Priority 0 Outcome

| Component Set | Status | Notes |
|---|---|---|
| Priority 0 recipe contracts | complete | All eight components are present in the recipe layer |
| Priority 0 validation | complete | Recipe structure and references now validate |
| Priority 0 atomic Figma layer | pending | Still needs component-page implementation |

### Missing Priority 1

| Component | Status | Why It Matters |
|---|---|---|
| Tooltip | planned | Helps explain compact UI affordances |
| Popover | planned | Needed for lightweight overlays and inline actions |
| Menu | planned | Needed for action grouping |
| Avatar | planned | Needed for identity and collaborative interfaces |
| Spinner | planned | Needed for async state expression |
| Skeleton | planned | Needed for loading surfaces |
| Progress | planned | Needed for flows and long-running states |

### Missing Priority 2

| Component | Status | Why It Matters |
|---|---|---|
| Table | planned | Needed for data-rich app surfaces |
| Stat | planned | Needed for dashboards and metric blocks |
| EmptyState | planned | Needed for product UX completeness |
| Divider | planned | Useful low-level layout primitive |
| List | planned | Useful for content and product structures |
| Banner | planned | Useful for global system messaging |
| Toast | planned | Needed for transient feedback patterns |

## Current Recommendation

Do not treat the component layer as done.

Treat it as a controlled workstream that should be completed before we claim the
system can reliably drive a full Chakra UI v3 component library.

## Cross References

- [recipes/component-recipes.mjs](../recipes/component-recipes.mjs)
- [composite/composite-recipes.mjs](../composite/composite-recipes.mjs)
- [page/page-blocks.mjs](../page/page-blocks.mjs)
- [docs/layer-boundaries.md](./layer-boundaries.md)
- [docs/roadmap.md](./roadmap.md)

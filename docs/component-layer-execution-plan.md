# Component Layer Execution Plan

## Purpose

This document is the executable plan for the current component-layer milestone.

It is not only a direction document.

It defines:

- the current milestone goal
- the exact execution order
- how each step should be validated
- when work counts as complete
- how to start repair when something fails
- when failures must be recorded

## Current Milestone

### Name

- Priority 0 Component Completion

### Goal

- complete the missing Priority 0 components so the repository has a usable
  Chakra UI v3-first component layer for forms, disclosure, and compact status
  patterns

### Status

- completed at the recipe-contract level
- validated in the repository
- no recorded repeated issue pattern so far
- next follow-up is the Priority 0 atomic Figma component layer

### Success Statement

This milestone is complete when:

- all Priority 0 components are added to
  [recipes/component-recipes.mjs](../recipes/component-recipes.mjs)
- each Priority 0 component has a stable contract shape
- each Priority 0 component has validation evidence
- the component layer status can be reviewed without guessing what is done

Current result:

- satisfied

## In Scope

- `Textarea`
- `Select`
- `Checkbox`
- `RadioGroup`
- `Switch`
- `Badge`
- `Tabs`
- `Accordion`

These components come from
[component-layer-gap-audit.md](./component-layer-gap-audit.md).

## Out Of Scope

Do not expand scope during this milestone unless a blocker makes it unavoidable.

Out of scope for this phase:

- `Tooltip`
- `Popover`
- `Menu`
- `Avatar`
- `Spinner`
- `Skeleton`
- `Progress`
- `Table`
- `Toast`

## Execution Order

Follow this order unless a specific dependency forces a change.

### Step 1

- normalize the component contract shape

Output:

- confirm that every component entry should use the same structural sections

Required sections:

- `description`
- `colorStrategy`
- `slots`
- `sizes` or equivalent size definition
- `variants` or status/selection modes
- `states`
- semantic token references
- Chakra-specific notes if needed

### Step 2

- implement core form controls first

Order:

1. `Textarea`
2. `Select`
3. `Checkbox`
4. `RadioGroup`
5. `Switch`

Reason:

- these unlock the most real product forms with the least ambiguity

### Step 3

- implement compact status and navigation primitives

Order:

1. `Badge`
2. `Tabs`
3. `Accordion`

Reason:

- these are broadly reusable in both page and product contexts and directly
  support disclosure and status communication

### Step 4

- update documentation and status after each component batch

Documents to update:

- [component-layer-gap-audit.md](./component-layer-gap-audit.md)
- [roadmap.md](./roadmap.md) if milestone state changes
- [conversation-record.md](./conversation-record.md) only if a design rule or
  boundary changes

### Step 5

- validate the whole component layer before expanding scope

Do not start Priority 1 work before Priority 0 passes the milestone checks.

## Per-Component Workflow

For each component, follow the same workflow.

### Phase A

- define intent

Questions to answer:

- what UI job does this component do
- which semantic tokens should it consume
- which states are essential
- which variants are stable enough to expose

### Phase B

- define contract

Add the component entry in
[recipes/component-recipes.mjs](../recipes/component-recipes.mjs).

Minimum output:

- component name
- description
- slots
- sizes
- variants or modes
- states
- semantic references

### Phase C

- check Chakra UI v3 alignment

Validate:

- the component can be implemented through Chakra's current structure
- `colorPalette` is used only where it is appropriate
- component-only decisions do not leak back into the semantic root layer

### Phase D

- validate contract quality

Check:

- naming consistency
- missing required states
- semantic token misuse
- avoid raw color ramps in component rules

### Phase E

- mark status and capture follow-up needs

Each component should be marked as one of:

- `planned`
- `in progress`
- `usable`
- `done`

## Validation Rules

### Required Validation For Each Component

Before a component is considered `usable`, verify:

1. the recipe file still imports and validates
2. size, variant, and state sections are present where appropriate
3. semantic references point to valid tokens
4. the component does not introduce root-layer semantic drift
5. the component fits the current Chakra UI v3-first model

### Required Validation For The Milestone

Before the whole milestone is considered complete, verify:

1. all Priority 0 components exist
2. all Priority 0 components have a consistent contract shape
3. the design-system validation script passes
4. the gap audit reflects the new status correctly
5. at least one summary review confirms there are no obvious missing core form
   controls in Priority 0

## Completion Criteria

This milestone is complete only when all of these are true:

- the eight Priority 0 components are implemented
- they are marked `usable` or `done`
- no component in Priority 0 is left as a partial stub
- validation passes without known unresolved blockers
- unresolved issues are either repaired or explicitly recorded in the issue log

## Repair Workflow

If a problem is found during implementation or validation, use this sequence.

### Repair Step 1

- stop expansion

Do not continue adding new components until the current failing component is
understood.

### Repair Step 2

- classify the failure

Classify as one of:

- schema shape problem
- semantic token problem
- Chakra mapping problem
- naming problem
- validation gap
- documentation mismatch

### Repair Step 3

- apply targeted repair

Fix only the broken part first.

Do not rewrite the whole component layer unless the failure proves the shared
structure is wrong.

### Repair Step 4

- re-run validation

Recheck:

- recipe importability
- token references
- milestone checklist impact

## Failure Recording Rules

Not every small mistake needs a permanent record.

Use these thresholds.

### Threshold 1

If the same component fails once:

- repair it directly
- no permanent issue record required

### Threshold 2

If the same component fails twice for the same category of reason:

- add a short repair note in the working change
- check whether the failure reveals a shared pattern

### Threshold 3

If the same component fails three times, or if the same failure pattern appears
across two or more components:

- record it in [component-issue-log.md](./component-issue-log.md)
- include root cause, fix, and prevention note
- do not continue broad expansion until the pattern is understood

### Threshold 4

If a failure changes a boundary rule, semantic rule, or planning rule:

- also record the decision in
  [conversation-record.md](./conversation-record.md)

## Review Cadence

Review should happen at these checkpoints:

### Checkpoint 1

- after the first two Priority 0 components

Goal:

- verify the contract shape is holding

### Checkpoint 2

- after all form controls are added

Goal:

- verify the system covers the basic form surface coherently

### Checkpoint 3

- after all Priority 0 components are added

Goal:

- run milestone completion review

## Recommended Working Order For Us

If we implement this milestone together, the recommended order is:

1. stabilize the recipe schema pattern
2. add `Textarea`
3. add `Select`
4. add `Checkbox`
5. add `RadioGroup`
6. add `Switch`
7. run a form-control review
8. add `Badge`
9. add `Tabs`
10. add `Accordion`
11. run milestone validation
12. update status docs

## Deliverables

This milestone should produce:

- updated [recipes/component-recipes.mjs](../recipes/component-recipes.mjs)
- updated [component-layer-gap-audit.md](./component-layer-gap-audit.md)
- updated [roadmap.md](./roadmap.md) if milestone status changes
- issue records in [component-issue-log.md](./component-issue-log.md) when
  thresholds are met

## Outcome Snapshot

This execution pass completed:

- normalized recipe contract sections
- Priority 0 recipe contracts
- component-level validation extension

This execution pass did not yet complete:

- Priority 0 atomic Figma component pages
- Priority 1 expansion

## Cross References

- [component-layer-gap-audit.md](./component-layer-gap-audit.md)
- [component-issue-log.md](./component-issue-log.md)
- [roadmap.md](./roadmap.md)
- [layer-boundaries.md](./layer-boundaries.md)
- [recipes/component-recipes.mjs](../recipes/component-recipes.mjs)

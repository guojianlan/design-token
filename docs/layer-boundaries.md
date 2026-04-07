# Layer Boundaries

## Purpose

This document defines which layers of the system are library-agnostic and
which layers are library-specific.

The goal is to keep the design system reusable without pretending that every
implementation detail is universal.

## Core Conclusion

This repository is currently:

- library-agnostic at the lower layers
- Chakra UI v3 aware at the implementation mapping layer
- intended to stay reusable above Chakra

That means Chakra is the current first adapter, not the only possible future.

## Boundary Model

### 1. Foundation

Role:

- primitive design materials

Owns:

- color ramps
- spacing
- radius
- typography primitives
- breakpoints
- shadows

Library Scope:

- library-agnostic

Why:

- these values should remain valid whether the implementation target is Chakra,
  shadcn/ui, or another component system

### 2. Semantic

Role:

- shared UI meaning

Owns:

- `bg.*`
- `fg.*`
- `border.*`
- `primary.*`
- `secondary.*`
- `success.*`
- `warning.*`
- `danger.*`
- `focusRing`

Library Scope:

- library-agnostic, with a compatibility bridge for Chakra-style palette
  consumption

Why:

- semantic tokens describe what a value means in UI, not which framework API
  consumes it

Important:

- `focusRing` is semantic because it describes interaction meaning
- `colorPalette` is not the semantic layer itself; it is a way an adapter may
  consume palette semantics

### 3. Component Contract

Role:

- define reusable component behavior and design intent

Owns:

- component names
- slots
- size options
- variant names
- state expectations
- prop-level meaning

Library Scope:

- mostly library-agnostic

Why:

- a `Button`, `Input`, or `Dialog` should preserve the same product meaning
  even if the implementation target changes

Important:

- variant names may stay here when they represent stable design meaning
- exact implementation details should not be treated as universal if they come
  from a specific library

### 4. Library Adapter

Role:

- translate semantic and component contracts into one specific UI library's
  implementation model

Examples:

- Chakra UI v3:
  `colorPalette`, recipe mapping, state token mapping, slot rules
- shadcn/ui:
  CSS variable mapping, `cva` variants, Radix slot structure, class contracts

Library Scope:

- library-specific

Why:

- this is the only layer that should know how a particular library consumes
  design meaning

### 5. Composite And Page Layers

Role:

- define reusable section structures and page-level content contracts

Owns:

- `Header`
- `Hero`
- `Footer`
- page blocks
- page schema
- template capture

Library Scope:

- library-agnostic

Why:

- page and section meaning should outlive any one component implementation

## Current Repository Mapping

Today the repository maps to this model like this:

- `foundation/*`
  Foundation layer
- `custom-semantic-tokens.mjs` and `.md`
  Semantic layer with Chakra compatibility guidance
- `recipes/component-recipes.mjs`
  currently combines two responsibilities:
  component contract
  Chakra UI v3 adapter mapping
- `composite/*`
  composite layer
- `page/*`
  page block, schema, and planning layers
- `templates/*`
  reusable page outcome layer

## What This Means In Practice

It is valid to keep building components through Chakra's structure right now,
because Chakra is our current implementation adapter.

That does not make the whole system Chakra-only.

The reusable center of gravity should remain:

- foundation
- semantic meaning
- component intent
- composite intent
- page schema

## Chakra-Specific Concepts

Treat these as adapter concepts, not universal truth:

- `colorPalette`
- Chakra recipe wiring
- Chakra slot implementation details
- Chakra-specific prop or state mapping

They are good implementation tools, but they should not redefine the semantic
layer itself.

## Reuse With shadcn/ui

If the target changes to shadcn/ui, these layers can still be reused directly:

- foundation
- semantic
- most component contracts
- composites
- page schema
- templates

The part that should change is the adapter logic:

- how tokens become CSS variables
- how variants are expressed in `cva`
- how slots map into Radix or custom component structure

## Current Rule

Use Chakra's layering where it is a good implementation model.

Do not let Chakra-specific consumption patterns redefine the meaning of the
core system.

## Future Direction

If multiple implementation targets become active, split the current
`recipes/component-recipes.mjs` responsibility into:

- component contract
- Chakra adapter
- future shadcn adapter

The current combined file is acceptable for now because Chakra is the active
first implementation target.

## Cross References

- [README.md](../README.md)
- [custom-semantic-tokens.md](../custom-semantic-tokens.md)
- [recipes/component-recipes.mjs](../recipes/component-recipes.mjs)
- [why-how-use.md](./why-how-use.md)
- [roadmap.md](./roadmap.md)

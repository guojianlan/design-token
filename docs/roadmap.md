# Roadmap

## North Star

Turn this repository from a design description set into a design-driven
development engine.

That means one shared system should be able to support:

- design explanation
- Figma library authoring
- prompt-driven page planning
- template capture
- design-to-code
- code-to-design

## Working Principle

We should not pursue every possible goal at the same time.

We should work in stages where each stage has:

- a clear outcome
- a clear reason
- a clear completion signal

## Current Stage

### Stage 1

Name:

- System Foundation And Page Input Contract

Goal:

- stabilize the layered system so page planning, Figma placeholders, and future
  code generation can speak the same language

Includes:

- foundation references
- semantic token strategy
- layer boundary definition
- component and composite recipes
- component layer gap audit
- component layer execution plan
- block registry
- placeholder copy protocol
- page schema contract
- first reusable templates

Done When:

- placeholders are neutral and reusable
- page schema fields exist for current templates
- templates and Figma examples no longer depend on one accidental business demo
- system documentation explains why each layer exists
- the team can distinguish reusable core layers from Chakra-specific mapping
- the component layer has an explicit coverage plan and completion criteria
- the component layer has a milestone-level execution and repair workflow

## Next Stages

### Stage 2

Name:

- Page Input To Figma Assembly

Goal:

- make the schema able to populate reusable Figma template instances in a
  repeatable way

Includes:

- page JSON examples
- field-to-instance mapping rules
- instructions for updating composite instances from schema
- stable naming rules for Figma editable properties

Done When:

- one page schema can reliably fill one Figma template
- placeholder fields and instance properties line up cleanly

### Stage 3

Name:

- Page Input To Code Assembly

Goal:

- make the same schema drive page code structure instead of only driving Figma

Includes:

- page prop contract
- block-to-component mapping
- content slot mapping
- SEO and accessibility defaults in generated page structure

Done When:

- one page schema can generate a code page skeleton using the same block order
  and field names

### Stage 4

Name:

- Round-Trip Governance

Goal:

- keep Figma, docs, and code aligned over time instead of drifting after the
  first generation

Includes:

- sync rules
- validation rules
- versioning rules
- change log expectations
- review checkpoints for semantic, component, and page changes

Done When:

- system changes can be reviewed and updated without guessing which layer broke
  alignment

### Stage 5

Name:

- Cross-Project Reuse

Goal:

- turn this repository into something that can seed new projects and future
  skills

Includes:

- reusable skills
- project bootstrap guidance
- import and export patterns
- domain template packs

Done When:

- a new project can reuse the system with only brand and business-specific
  adaptation

## Immediate Priorities

The next focused items should be:

1. create Priority 0 atomic Figma component specs from the completed recipe contracts
2. create one concrete page JSON example from the schema
3. define how each schema field maps into Figma composite instance properties
4. define how the same schema maps into page code props
5. add validation for schema completeness and block compatibility

## Decision Rule

If a new idea appears, we should place it into one of these stages before
building it.

If it does not clearly help the current stage, capture it but do not let it
redirect the current milestone.

## Cross References

- [README.md](../README.md)
- [component-layer-gap-audit.md](./component-layer-gap-audit.md)
- [component-layer-execution-plan.md](./component-layer-execution-plan.md)
- [page-schema-contract.md](../page/page-schema-contract.md)
- [page-workflow.md](../page/page-workflow.md)
- [conversation-record.md](./conversation-record.md)

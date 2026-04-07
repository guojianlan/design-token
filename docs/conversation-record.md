# Conversation Record

## Purpose

This document records the key ideas that were jointly confirmed while shaping
this repository. It exists so future work can explain not only what the system
is, but why it became this way.

## Record Format

Each entry keeps a simple structure:

- topic
- concern
- conclusion
- why it matters

## Entry 1

Topic:

- semantic tokens should be meaning-first

Concern:

- raw color-first naming makes brand changes and accessibility changes expensive

Conclusion:

- root color tokens should stay semantic, using groups such as `bg`, `fg`, `border`
- palette groups such as `primary`, `secondary`, `success`, `warning`, and `danger` remain for Chakra compatibility

Why it matters:

- design and code can change color sources without renaming page decisions

## Entry 2

Topic:

- `token.json` should not remain the mother file

Concern:

- exported token snapshots are useful for compatibility, but weak as a long-term system explanation layer

Conclusion:

- `token.json` remains an import/export artifact
- readable system ownership should move into the repository's foundation and semantic docs

Why it matters:

- the system becomes maintainable by humans, not only by tooling

## Entry 3

Topic:

- page planning should stay prompt-driven

Concern:

- rigid page contracts limit model flexibility and force pages into overly fixed structures

Conclusion:

- page planning should use a weak-constraint block registry
- prompt and follow-up questions decide the final composition

Why it matters:

- the model can still adapt to different business goals, SEO needs, and GEO constraints

## Entry 4

Topic:

- templates should come from conversation

Concern:

- pre-hardcoded templates become stale or too rigid if they are created before enough real usage exists

Conclusion:

- templates should be captured from successful page-planning conversations

Why it matters:

- templates preserve real working patterns instead of speculative ones

## Entry 5

Topic:

- page sections should not stay as loose wireframes forever

Concern:

- if blocks never connect to real components, the system stays too abstract and fails to use the Chakra kit

Conclusion:

- section-level page work should evolve toward real composite assets and component-backed templates

Why it matters:

- the design system becomes more directly reusable in Figma and in development

## Entry 6

Topic:

- `Header`, `Footer`, `Hero`, and similar structures need a stronger home

Concern:

- these elements are reused across many pages and should not be reinvented inside every block

Conclusion:

- add a `composite` layer between components and blocks

Why it matters:

- page blocks can stay business-focused while repeated structures remain system-driven

## Entry 7

Topic:

- the process itself should be documented

Concern:

- teams forget why earlier decisions were made, and later discussions lose context

Conclusion:

- save the workflow, rationale, and conversation record directly in the repository

Why it matters:

- future collaborators can understand not only how to use the system, but how it was negotiated

## Entry 8

Topic:

- composite assets need both an asset layer and a readable presentation layer

Concern:

- if composites only exist as raw component sets on the canvas, the system is technically reusable but still hard to review, explain, and govern

Conclusion:

- keep the raw reusable composite assets
- also present them in a catalog-style Figma page section that is easier to scan, compare, and discuss

Why it matters:

- the system becomes easier to review as a design library instead of feeling like a hidden implementation detail

## Entry 9

Topic:

- page templates should be assembled from composites once those composites exist

Concern:

- if a template still uses loose wireframe sections after the composite layer is available, the workflow breaks and the page cannot really drive code or future design reuse

Conclusion:

- after `Header`, `Hero`, `LogoCloud`, `FeatureCardGrid`, `FAQSection`, `CTASection`, and `Footer` exist as composites, landing-page templates should instantiate those assets directly

Why it matters:

- this is the first real bridge from system definition to reusable page delivery

## Entry 10

Topic:

- composite pages in Figma need layout governance, not only content

Concern:

- if the composite page only keeps growing as a long vertical stack, it becomes hard to review, hard to teach, and hard to extend consistently

Conclusion:

- organize the Figma composite page by page-function taxonomy
- separate compact review previews from raw source assets

Why it matters:

- the page becomes a reusable system surface instead of a temporary scratch board

## Entry 11

Topic:

- source assets in Figma should use display wrappers

Concern:

- even after category grouping is added, bare component sets still look unfinished and do not communicate where the asset boundary or preview stage actually is

Conclusion:

- source assets should follow a wrapped presentation pattern similar to Chakra component pages
- each source asset should include a title area and a bounded stage area

Why it matters:

- the source area becomes easier to review, easier to extend, and closer to a real library surface

## Entry 12

Topic:

- composite assets should be modeled as grouped configurable sets, not only displayed neatly

Concern:

- even with better layout and wrappers, a loose component without grouped variants and exposed properties still falls short of a real library asset

Conclusion:

- same-class composite variations should be modeled as `component set`
- key text and visibility controls should be exposed as component properties when useful

Why it matters:

- the composite layer becomes inspectable and configurable in the same spirit as mature component libraries

## Entry 13

Topic:

- reusable templates and composite examples should not keep a hidden business bias

Concern:

- if default example copy uses a specific product theme, later templates, prompts, and Figma reviews will keep drifting back toward that domain even when the system is meant to be generic

Conclusion:

- default copy in reusable assets should follow a placeholder copy protocol
- placeholders should expose intent such as `[Product Name]`, `[Core Value Proposition]`, and `[Primary CTA]`
- workflow examples should also stay generic unless the template is intentionally domain-specific

Why it matters:

- the system becomes easier to reuse across projects and much easier to map into props, CMS fields, and design-to-code workflows

## Entry 14

Topic:

- page templates need a stable input contract and the project needs a clearer roadmap

Concern:

- if templates only exist as descriptive documents and Figma examples, later code generation and page reuse will still invent new input shapes
- if the project does not keep a visible staged roadmap, each turn risks creating a new top-level goal

Conclusion:

- add a page schema layer between block planning and templates
- add a roadmap document that defines the current stage, next stages, and immediate priorities

Why it matters:

- the system gains a reusable page input contract and the collaboration gains a shared planning map instead of drifting goal-by-goal

## Entry 15

Topic:

- the boundary between reusable core layers and Chakra-specific mapping needs to be explicit

Concern:

- if Chakra's implementation model is treated as the entire system, the team may wrongly assume the repository cannot later support shadcn/ui or another component library

Conclusion:

- keep `foundation` and `semantic` library-agnostic
- treat Chakra UI v3 as the current first implementation adapter
- allow component contracts, composites, and page schemas to remain reusable above Chakra
- document that `recipes/component-recipes.mjs` currently combines reusable component intent and Chakra-specific mapping

Why it matters:

- the system stays practical for the current Chakra workflow without losing the ability to evolve into a broader design-driven framework later

## Entry 16

Topic:

- the component layer needs an explicit gap audit and implementation plan

Concern:

- without a coverage plan, the repository may look further along than it really is, and component work will expand opportunistically instead of building a usable Chakra UI v3-first library in a stable order

Conclusion:

- define the current component layer as usable but incomplete
- document existing coverage, missing components, priority order, and completion criteria
- treat the component layer as an explicit workstream before claiming the system can drive a fuller component library

Why it matters:

- implementation can now follow a visible plan instead of guessing which primitive to add next

## Entry 17

Topic:

- the current component milestone needs an execution plan with validation and repair rules

Concern:

- a gap audit explains what is missing, but it still does not tell the team exactly how to run the milestone, when to stop expansion, how to start repair, or when repeated failures must be recorded

Conclusion:

- add a component-layer execution plan
- define milestone completion criteria
- define repair workflow and issue-log thresholds for repeated failures

Why it matters:

- the team can now execute the milestone with one shared operational process instead of only a list of desired outcomes

## Entry 13

Topic:

- source hierarchy should stay shallow

Concern:

- too many descriptive wrappers make the Layers panel harder to use and weaken the direct connection between the user and the actual component set

Conclusion:

- flatten the source area to emphasize category section, asset label, and component set

Why it matters:

- the library stays understandable without making the actual asset harder to reach

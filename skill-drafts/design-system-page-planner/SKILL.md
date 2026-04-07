---
name: design-system-page-planner
description: Plan a business page from a short prompt using the repo's foundation, semantic tokens, component recipes, page block registry, SEO/accessibility/GEO checks, and follow-up questions. Use when the user wants to design or structure a landing page, pricing page, campaign page, product page, or reusable page template from conversation.
metadata:
  short-description: Plan pages from prompts
---

# Design System Page Planner

Use this skill when the user gives a page goal in natural language and wants a block-level page plan instead of a hardcoded template.

## Workflow

1. Read the current repo layers in this order:
   - `foundation/README.md`
   - `foundation/foundation-primitives.mjs`
   - `custom-semantic-tokens.mjs`
   - `recipes/component-recipes.mjs`
   - `page/page-blocks.mjs`
2. Parse the brief into:
   - page type
   - audience
   - CTA
   - SEO priority
   - proof availability
   - GEO/localization needs
3. Recommend a candidate block set from `page/page-blocks.mjs`.
4. Identify:
   - reusable blocks that already exist
   - missing blocks worth adding
   - risks to SEO, accessibility, or conversion
5. Ask only the highest-value follow-up questions if needed.
6. Produce:
   - recommended block order
   - why each block belongs
   - notes on semantic direction and component usage
7. If the page is finalized, suggest capturing it as a template in `templates/`.

## Guardrails

- Do not hardcode a full page before understanding the business goal.
- Use the block registry as guidance, not as a prison.
- Prefer one clear CTA path unless the user explicitly needs more.
- Mention SEO, accessibility, and GEO tradeoffs when they materially affect the page.

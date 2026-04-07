# Page Workflow

## Purpose

This document defines the intended workflow for prompt-driven page planning.

The goal is not to hardcode every page in advance.

The goal is to let conversation decide the page while the repository provides:

- a stable block vocabulary
- reusable composites for repeated shell and section structures
- semantic and component boundaries
- quality checks for SEO, accessibility, and GEO
- a way to capture successful page patterns as templates

## Core Idea

Use `page/page-blocks.mjs` as a weak-constraint registry, not as a rigid page blueprint.

That means:

- the prompt decides what kind of page we want
- the registry suggests which blocks fit the job
- composites give those blocks a reusable implementation center
- follow-up questions narrow ambiguity
- the final chosen structure is saved as a reusable template

## Recommended Flow

1. Start with a one-sentence brief

Example:

- "Make a landing page for a B2B SaaS product focused on SEO and free trial conversion."

Use generic product descriptions in workflow examples unless the goal is to
capture a deliberately domain-specific template.

2. Translate the brief into planning dimensions

Always identify:

- page type
- primary audience
- primary CTA
- SEO importance
- proof assets available
- GEO or localization requirements

3. Recommend a candidate block set

Use the block registry to answer:

- which blocks should likely be included
- which blocks are optional
- which blocks are missing from the current system

4. Ask only the highest-value follow-up questions

Prefer short clarifying questions such as:

- Should pricing appear on-page?
- Do we have testimonials or logos?
- Is the page global or localized for a specific market?

5. Assemble the page

After questions are answered:

- choose block order
- choose emphasis
- choose semantic direction
- choose which composites and components to use
- prefer existing composites before creating new one-off section structures

6. Capture the template

Once the page structure feels right, save it into `templates/`.

This turns one successful conversation into a reusable starting point for the next similar page.

If the page is also represented in Figma:

- keep a readable composite catalog for review
- assemble the final page from composite instances where possible
- avoid stopping at low-fidelity wireframes once the reusable assets are ready

## What The Registry Owns

- block names
- block purpose
- recommended composites
- recommended components
- recommended semantic tokens
- SEO notes
- accessibility notes
- GEO notes
- add/skip heuristics

## What The Prompt Owns

- final page goal
- page tone
- exact block order
- content depth
- copy direction
- business-specific constraints

## Quality Checks

Before a template is saved, verify:

- the page has one clear primary CTA
- the heading hierarchy is logical
- key claims are supported by proof where needed
- accessibility is not relying on color alone
- localization-sensitive content is identified
- block count is appropriate for the user intent

## Cross References

- [../composite/composite-recipes.mjs](../composite/composite-recipes.mjs)
- [page-blocks.mjs](./page-blocks.mjs)
- [templates/README.md](../templates/README.md)
- [README.md](../README.md)

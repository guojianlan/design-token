/**
 * Flexible page block registry.
 *
 * This layer intentionally avoids locking page composition too early.
 * It gives the model a shared vocabulary of reusable blocks, selection hints,
 * and quality checks while leaving final page assembly to prompt-driven
 * planning and follow-up questions.
 */

const foundation = (path) => `foundation.${path}`;
const semantic = (path) => `semantic.${path}`;
const component = (name) => `component.${name}`;
const composite = (name) => `composite.${name}`;
const pageBlock = (name) => `pageBlock.${name}`;

export const pageBlockMeta = {
  version: "2026-04-05.1",
  title: "Prompt-Driven Page Block Registry",
  principles: [
    "Prompt and conversation should decide page composition.",
    "The registry should suggest valid blocks and quality checks, not force a fixed screen.",
    "Blocks should recommend components, semantics, SEO, accessibility, and GEO guidance.",
    "Templates should be captured from successful conversations instead of pre-hardcoding every page.",
  ],
  freedomModel: {
    registryDefines: [
      "available block vocabulary",
      "recommended components and tokens",
      "selection heuristics",
      "quality and accessibility checks",
    ],
    promptDefines: [
      "page goal",
      "target audience",
      "conversion path",
      "content depth",
      "brand tone",
      "final block order",
    ],
  },
};

export const pagePlanningQuestions = [
  {
    id: "goal",
    question: "What is the page trying to achieve: conversion, education, trust, launch, signup, or support?",
  },
  {
    id: "audience",
    question: "Who is the primary audience and how aware are they of the product already?",
  },
  {
    id: "primaryAction",
    question: "What is the single most important CTA for the page?",
  },
  {
    id: "seo",
    question: "Does the page need search-driven discovery and keyword targeting?",
  },
  {
    id: "geo",
    question: "Does the page need region, language, market, or industry-specific adaptation?",
  },
  {
    id: "proof",
    question: "What proof assets exist already: logos, testimonials, metrics, screenshots, or pricing?",
  },
];

export const pageBlocks = {
  SectionShell: {
    kind: "layout",
    purpose: "Reusable section wrapper that keeps width, spacing, and copy rhythm consistent.",
    fitFor: ["all-pages"],
    outcomes: ["clarity", "consistency"],
    requiredSlots: ["content"],
    optionalSlots: ["eyebrow", "actions", "supportingVisual"],
    uses: [],
    layout: {
      variants: {
        default: {
          maxWidth: foundation("layout.containers.shell"),
          paddingInline: foundation("layout.padding.desktopX"),
          paddingBlock: foundation("layout.padding.sectionY"),
        },
        prose: {
          maxWidth: foundation("layout.containers.prose"),
          paddingInline: foundation("layout.padding.desktopX"),
          paddingBlock: foundation("layout.padding.sectionY"),
        },
        feature: {
          maxWidth: foundation("size.content.shell"),
          paddingInline: foundation("layout.padding.desktopX"),
          paddingBlock: foundation("space.20"),
        },
      },
    },
    recommendedSemantics: [semantic("bg"), semantic("fg"), semantic("fg.muted")],
    seo: {
      helps: ["predictable heading structure"],
      avoid: ["using shell blocks as the only content strategy"],
    },
    accessibility: {
      require: ["meaningful section headings when sections are navigable landmarks"],
    },
    geo: {
      localize: ["section density when markets prefer shorter or longer sales copy"],
    },
  },
  LandingHero: {
    kind: "marketing",
    purpose: "Above-the-fold positioning block for product promise and primary conversion.",
    fitFor: ["saas-landing", "product-launch", "feature-page", "campaign-page"],
    outcomes: ["conversion", "positioning", "seo"],
    requiredSlots: ["headline", "supportingCopy", "primaryCta"],
    optionalSlots: ["eyebrow", "secondaryCta", "productVisual", "socialProof", "trustBadge"],
    uses: [composite("Hero"), component("Button"), component("Card"), component("Dialog")],
    layout: {
      wrapper: pageBlock("SectionShell"),
      recommendedVariant: "feature",
      contentMaxWidth: foundation("layout.containers.prose"),
      visualMaxWidth: foundation("size.content.feature"),
      gap: foundation("space.8"),
    },
    recommendedSemantics: [
      semantic("bg"),
      semantic("fg"),
      semantic("fg.muted"),
      semantic("primary.subtle"),
      semantic("primary.fg"),
    ],
    addWhen: [
      "the page needs a clear H1 and CTA immediately",
      "the product needs fast positioning for first-time visitors",
    ],
    skipWhen: [
      "the page is pure documentation or utility UI",
    ],
    seo: {
      helps: ["clear H1 intent", "keyword-aligned supporting copy", "strong above-the-fold relevance"],
      avoid: ["too many competing CTAs", "headline that hides the actual product category"],
    },
    accessibility: {
      require: ["single H1", "visible CTA labels", "supporting image alt text when meaningful"],
    },
    geo: {
      localize: ["headline examples", "proof points", "CTA wording", "market-specific positioning"],
    },
  },
  SocialProof: {
    kind: "trust",
    purpose: "Trust-building block for logos, metrics, awards, and adoption signals.",
    fitFor: ["saas-landing", "enterprise-page", "pricing-page", "campaign-page"],
    outcomes: ["trust", "conversion"],
    requiredSlots: ["proofItems"],
    optionalSlots: ["headline", "metricStrip", "supportingCopy"],
    uses: [composite("LogoCloud"), component("Card")],
    layout: {
      wrapper: pageBlock("SectionShell"),
      recommendedVariant: "default",
      gap: foundation("space.6"),
    },
    recommendedSemantics: [semantic("bg"), semantic("border.subtle"), semantic("fg.muted")],
    addWhen: [
      "you already have customer logos, numbers, or adoption stats",
      "the audience is skeptical or high-consideration",
    ],
    seo: {
      helps: ["entity trust", "supporting commercial intent"],
      avoid: ["fake-looking logo strips with no real proof"],
    },
    accessibility: {
      require: ["logos need labels or accessible names if interactive", "metrics should not rely on color only"],
    },
    geo: {
      localize: ["regional customer logos", "country-specific compliance badges", "currency or adoption metrics"],
    },
  },
  FeatureGrid: {
    kind: "content",
    purpose: "Structured feature explanation block for grouped benefits or capabilities.",
    fitFor: ["saas-landing", "product-overview", "feature-page", "docs-home"],
    outcomes: ["education", "seo", "conversion"],
    requiredSlots: ["featureItems"],
    optionalSlots: ["headline", "supportingCopy", "visuals"],
    uses: [composite("FeatureCardGrid"), component("Card"), component("Button")],
    layout: {
      wrapper: pageBlock("SectionShell"),
      recommendedVariant: "default",
      gap: foundation("space.6"),
    },
    recommendedSemantics: [semantic("bg"), semantic("bg.panel"), semantic("fg"), semantic("fg.muted")],
    addWhen: [
      "the audience needs structured explanation before converting",
      "the page targets multiple capability-related keywords",
    ],
    seo: {
      helps: ["feature-level subheadings", "semantic content grouping", "scannable keyword coverage"],
      avoid: ["feature cards with only slogans and no real substance"],
    },
    accessibility: {
      require: ["clear heading hierarchy", "icons not used as the only meaning carrier"],
    },
    geo: {
      localize: ["example use cases", "compliance references", "market-specific terminology"],
    },
  },
  ProblemSolution: {
    kind: "narrative",
    purpose: "Problem framing plus solution mapping for audience pain points.",
    fitFor: ["saas-landing", "campaign-page", "consulting-page"],
    outcomes: ["education", "conversion"],
    requiredSlots: ["problemStatements", "solutionStatements"],
    optionalSlots: ["headline", "evidence", "beforeAfter"],
    uses: [component("Card"), component("Alert")],
    layout: {
      wrapper: pageBlock("SectionShell"),
      recommendedVariant: "prose",
      gap: foundation("space.6"),
    },
    recommendedSemantics: [semantic("bg.subtle"), semantic("fg"), semantic("danger.subtle"), semantic("success.subtle")],
    addWhen: [
      "the visitor needs emotional resonance before feature details",
      "the offer replaces an older painful workflow",
    ],
    seo: {
      helps: ["pain-point phrasing that mirrors search intent"],
      avoid: ["over-dramatized pain claims without concrete examples"],
    },
    accessibility: {
      require: ["color-coded problem and solution groups still need labels and headings"],
    },
    geo: {
      localize: ["pain language", "industry examples", "operational constraints by market"],
    },
  },
  UseCaseGrid: {
    kind: "content",
    purpose: "Audience or scenario-driven block showing who the product is for.",
    fitFor: ["saas-landing", "product-overview", "industry-page"],
    outcomes: ["education", "qualification", "seo"],
    requiredSlots: ["useCases"],
    optionalSlots: ["headline", "segmentationLabel", "cta"],
    uses: [composite("FeatureCardGrid"), component("Card"), component("Button")],
    layout: {
      wrapper: pageBlock("SectionShell"),
      recommendedVariant: "default",
      gap: foundation("space.6"),
    },
    recommendedSemantics: [semantic("bg"), semantic("bg.panel"), semantic("primary.subtle")],
    addWhen: [
      "the product serves multiple personas or jobs-to-be-done",
      "you want additional long-tail SEO coverage",
    ],
    seo: {
      helps: ["persona-aligned subtopics", "industry-specific relevance"],
      avoid: ["persona labels that are too vague to be useful"],
    },
    accessibility: {
      require: ["cards should still scan logically in mobile order"],
    },
    geo: {
      localize: ["persona priority by region", "industry naming conventions"],
    },
  },
  Testimonial: {
    kind: "trust",
    purpose: "Quote and outcome proof from real customers or users.",
    fitFor: ["saas-landing", "pricing-page", "enterprise-page", "campaign-page"],
    outcomes: ["trust", "conversion"],
    requiredSlots: ["quote", "speaker"],
    optionalSlots: ["company", "role", "metric", "image"],
    uses: [component("Card")],
    layout: {
      wrapper: pageBlock("SectionShell"),
      recommendedVariant: "prose",
      gap: foundation("space.4"),
    },
    recommendedSemantics: [semantic("bg.panel"), semantic("fg"), semantic("fg.muted"), semantic("border.subtle")],
    addWhen: [
      "real customer voices are available",
      "the purchase decision requires trust transfer",
    ],
    seo: {
      helps: ["commercial trust", "E-E-A-T-style support if quotes are attributable"],
      avoid: ["anonymous or unverifiable testimonials unless clearly labeled"],
    },
    accessibility: {
      require: ["quoted content should remain readable and not rely on decorative quotation marks alone"],
    },
    geo: {
      localize: ["regional customers", "localized names and titles", "market-relevant proof"],
    },
  },
  Pricing: {
    kind: "conversion",
    purpose: "Package, plan, or offer comparison block for high-intent visitors.",
    fitFor: ["pricing-page", "saas-landing", "campaign-page"],
    outcomes: ["conversion", "qualification"],
    requiredSlots: ["plans"],
    optionalSlots: ["headline", "billingToggle", "faqLink", "contactSalesCta"],
    uses: [component("Card"), component("Button"), component("Alert")],
    layout: {
      wrapper: pageBlock("SectionShell"),
      recommendedVariant: "default",
      gap: foundation("space.6"),
    },
    recommendedSemantics: [
      semantic("bg"),
      semantic("bg.panel"),
      semantic("primary.subtle"),
      semantic("border.subtle"),
      semantic("primary.border"),
    ],
    addWhen: [
      "pricing clarity removes sales friction",
      "the visitor is close to signup or purchase",
    ],
    skipWhen: [
      "pricing is bespoke and would create more confusion than clarity",
    ],
    seo: {
      helps: ["transactional intent", "pricing-related queries"],
      avoid: ["hidden plan constraints that force extra clicks for understanding"],
    },
    accessibility: {
      require: ["plan comparisons should work in a stacked mobile layout", "do not rely on color only for featured plan"],
    },
    geo: {
      localize: ["currency", "tax handling", "regional plan availability", "billing copy"],
    },
  },
  FAQ: {
    kind: "seo-support",
    purpose: "Question-answer block for objections, clarity, and search coverage.",
    fitFor: ["saas-landing", "pricing-page", "product-overview", "docs-home"],
    outcomes: ["seo", "education", "conversion"],
    requiredSlots: ["questions"],
    optionalSlots: ["headline", "supportLink"],
    uses: [composite("FAQAccordion"), component("Card"), component("Button")],
    layout: {
      wrapper: pageBlock("SectionShell"),
      recommendedVariant: "prose",
      gap: foundation("space.4"),
    },
    recommendedSemantics: [semantic("bg"), semantic("bg.panel"), semantic("fg"), semantic("fg.muted")],
    addWhen: [
      "users have repeated objections or implementation questions",
      "the page benefits from answer-driven search coverage",
    ],
    seo: {
      helps: ["question-based search intent", "supporting structured explanation"],
      avoid: ["stuffing unrelated keywords into fake FAQ entries"],
    },
    accessibility: {
      require: ["accordion triggers need button semantics", "expanded/collapsed state must be announced"],
    },
    geo: {
      localize: ["country-specific policy answers", "region-specific implementation details"],
    },
  },
  CTA: {
    kind: "conversion",
    purpose: "Closing conversion block that focuses attention on a single next action.",
    fitFor: ["saas-landing", "campaign-page", "pricing-page", "feature-page"],
    outcomes: ["conversion"],
    requiredSlots: ["headline", "primaryCta"],
    optionalSlots: ["supportingCopy", "secondaryCta", "urgencyNote"],
    uses: [composite("CTASection"), component("Button"), component("Card")],
    layout: {
      wrapper: pageBlock("SectionShell"),
      recommendedVariant: "feature",
      gap: foundation("space.4"),
    },
    recommendedSemantics: [semantic("primary.subtle"), semantic("primary.fg"), semantic("fg"), semantic("fg.muted")],
    addWhen: [
      "the page needs a strong closing ask",
      "there is a clear next action after proof and education blocks",
    ],
    seo: {
      helps: ["commercial intent completion"],
      avoid: ["duplicating the hero CTA with no additional reason to act"],
    },
    accessibility: {
      require: ["CTA text must be explicit about the next step", "color contrast remains clear on emphasized backgrounds"],
    },
    geo: {
      localize: ["CTA wording", "regional offer framing", "support or booking alternatives"],
    },
  },
  Footer: {
    kind: "navigation",
    purpose: "Closing navigation and trust boundary for legal, support, and secondary exploration.",
    fitFor: ["all-pages"],
    outcomes: ["trust", "navigation"],
    requiredSlots: ["navGroups"],
    optionalSlots: ["legal", "social", "regionalSelector"],
    uses: [composite("Footer"), component("Button")],
    layout: {
      wrapper: pageBlock("SectionShell"),
      recommendedVariant: "default",
      gap: foundation("space.6"),
    },
    recommendedSemantics: [semantic("bg.subtle"), semantic("fg"), semantic("fg.muted"), semantic("border.subtle")],
    seo: {
      helps: ["crawlable secondary navigation"],
      avoid: ["hiding core navigation behind scripted controls only"],
    },
    accessibility: {
      require: ["keyboard-reachable links", "clear region labels", "good color contrast for low-emphasis copy"],
    },
    geo: {
      localize: ["regional legal links", "language switcher", "market-specific support routes"],
    },
  },
};

export const pageArchetypes = {
  "saas-seo-landing": {
    description: "Flexible SaaS landing page focused on discoverability, trust, and conversion.",
    primaryGoals: ["seo", "conversion", "trust"],
    recommendedBlocks: [
      pageBlock("LandingHero"),
      pageBlock("SocialProof"),
      pageBlock("FeatureGrid"),
      pageBlock("UseCaseGrid"),
      pageBlock("FAQ"),
      pageBlock("CTA"),
      pageBlock("Footer"),
    ],
    optionalBlocks: [
      pageBlock("ProblemSolution"),
      pageBlock("Testimonial"),
      pageBlock("Pricing"),
    ],
    questionsToConfirm: [
      "Should pricing appear on-page or stay behind the CTA?",
      "Do we already have logos, testimonials, or metrics?",
      "Which keyword cluster matters most for the H1 and first sections?",
    ],
    template: "../templates/saas-landing-page.md",
  },
  "campaign-conversion-page": {
    description: "Lean campaign page optimized for focused offer conversion.",
    primaryGoals: ["conversion", "clarity"],
    recommendedBlocks: [
      pageBlock("LandingHero"),
      pageBlock("ProblemSolution"),
      pageBlock("CTA"),
      pageBlock("Footer"),
    ],
    optionalBlocks: [
      pageBlock("SocialProof"),
      pageBlock("FAQ"),
      pageBlock("Testimonial"),
    ],
    questionsToConfirm: [
      "Is the offer urgency real and supportable?",
      "Should the page collect leads directly or route to a product flow?",
    ],
    template: "../templates/conversion-campaign-page.md",
  },
};

/**
 * Page schema layer.
 *
 * This layer maps prompt-ready page structures into stable field contracts.
 * It sits between:
 *
 * - flexible block planning
 * - reusable Figma placeholder copy
 * - future code generation and page assembly
 *
 * The goal is not to freeze creativity.
 * The goal is to give successful templates a reusable input shape.
 */

const block = (name) => `pageBlock.${name}`;
const composite = (name) => `composite.${name}`;
const semantic = (path) => `semantic.${path}`;

export const pageSchemaMeta = {
  version: "2026-04-06.1",
  title: "Page Schema Contract",
  purpose: [
    "Turn placeholder copy into stable page fields.",
    "Give templates a reusable input structure.",
    "Create a bridge from prompt planning to Figma and code assembly.",
  ],
  principles: [
    "Schema should describe intent, not visual micromanagement.",
    "Fields should match reusable block and composite boundaries.",
    "Schema should stay readable to both humans and LLMs.",
    "A page can still omit optional blocks even when the schema defines them.",
  ],
};

export const schemaFieldGroups = {
  pageMeta: {
    fields: [
      "pageType",
      "goal",
      "audience",
      "primaryAction",
      "seoPriority",
      "geoScope",
      "tone",
    ],
  },
  content: {
    fields: [
      "header",
      "hero",
      "socialProof",
      "featureGrid",
      "problemSolution",
      "faq",
      "cta",
      "footer",
    ],
  },
};

export const blockFieldSchemas = {
  Header: {
    block: block("SectionShell"),
    composite: composite("Header"),
    fields: {
      brand: "[Product Name]",
      navItems: ["[Nav 1]", "[Nav 2]", "[Nav 3]", "[Nav 4]"],
      primaryActionLabel: "[Primary CTA]",
      secondaryActionLabel: "[Secondary CTA]",
    },
  },
  LandingHero: {
    block: block("LandingHero"),
    composite: composite("Hero"),
    semantics: [semantic("bg"), semantic("fg"), semantic("primary.subtle")],
    fields: {
      eyebrow: "[Page Type]",
      title: "[Core Value Proposition]",
      body: "[One-sentence supporting message that explains the value and outcome.]",
      primaryActionLabel: "[Primary CTA]",
      secondaryActionLabel: "[Secondary CTA]",
      proofTags: ["[Proof Tag 1]", "[Proof Tag 2]", "[Proof Tag 3]"],
      visualCardTitle: "[Visual Card Title]",
      visualCardBody: "[Visual support description]",
      dialogTitle: "[Dialog Title]",
      dialogBody: "[Dialog Body]",
    },
  },
  SocialProof: {
    block: block("SocialProof"),
    composite: composite("LogoCloud"),
    semantics: [semantic("border.subtle"), semantic("fg.muted")],
    fields: {
      label: "[Trust Signal Label]",
      items: ["[Customer 1]", "[Customer 2]", "[Customer 3]", "[Customer 4]", "[Customer 5]"],
      metrics: [
        { value: "[Metric]", label: "[Metric Label]" },
        { value: "[Metric]", label: "[Metric Label]" },
      ],
    },
  },
  FeatureGrid: {
    block: block("FeatureGrid"),
    composite: composite("FeatureCardGrid"),
    semantics: [semantic("bg.panel"), semantic("fg"), semantic("fg.muted")],
    fields: {
      eyebrow: "[Section Eyebrow]",
      title: "[Section value statement]",
      body: "[Section supporting copy that explains the value in practical terms.]",
      items: [
        {
          title: "[Feature Title 1]",
          description: "[Feature Description 1]",
          primaryLink: "[Primary Link]",
          secondaryLink: "[Secondary Link]",
        },
        {
          title: "[Feature Title 2]",
          description: "[Feature Description 2]",
          primaryLink: "[Primary Link]",
          secondaryLink: "[Secondary Link]",
        },
        {
          title: "[Feature Title 3]",
          description: "[Feature Description 3]",
          primaryLink: "[Primary Link]",
          secondaryLink: "[Secondary Link]",
        },
      ],
    },
  },
  ProblemSolution: {
    block: block("ProblemSolution"),
    composite: null,
    semantics: [semantic("fg"), semantic("warning.subtle"), semantic("success.subtle")],
    fields: {
      headline: "[Problem / Solution Section Title]",
      problemStatements: ["[Problem 1]", "[Problem 2]", "[Problem 3]"],
      solutionStatements: ["[Solution 1]", "[Solution 2]", "[Solution 3]"],
      evidence: "[Optional proof or evidence line]",
    },
  },
  FAQ: {
    block: block("FAQ"),
    composite: composite("FAQSection"),
    semantics: [semantic("fg"), semantic("fg.muted"), semantic("border.subtle")],
    fields: {
      title: "[FAQ Section Title]",
      body: "[Short section explanation or objection-framing copy.]",
      items: [
        { group: "[Question Group]", question: "[FAQ Question 1]", answer: "[FAQ Answer 1]" },
        { group: "[Question Group]", question: "[FAQ Question 2]", answer: "[FAQ Answer 2]" },
        { group: "[Question Group]", question: "[FAQ Question 3]", answer: "[FAQ Answer 3]" },
      ],
    },
  },
  CTA: {
    block: block("CTA"),
    composite: composite("CTASection"),
    semantics: [semantic("primary.subtle"), semantic("primary.fg")],
    fields: {
      eyebrow: "[CTA Type]",
      title: "[Primary conversion message]",
      body: "[Supporting line that reduces friction before action.]",
      primaryActionLabel: "[Primary CTA]",
      secondaryActionLabel: "[Secondary CTA]",
    },
  },
  Footer: {
    block: block("Footer"),
    composite: composite("Footer"),
    semantics: [semantic("bg"), semantic("fg.muted"), semantic("border.subtle")],
    fields: {
      brand: "[Product Name]",
      brandSummary: "[Footer Brand Summary]",
      groups: [
        { title: "Product", links: ["Features", "Templates", "Pricing"] },
        { title: "Resources", links: ["Docs", "FAQ", "Contact"] },
        { title: "Legal", links: ["Privacy", "Terms", "Accessibility"] },
      ],
    },
  },
};

export const pageTemplateSchemas = {
  saasLandingPage: {
    template: "templates/saas-landing-page.md",
    pageType: "saas-landing",
    requiredBlocks: [
      "LandingHero",
      "SocialProof",
      "FeatureGrid",
      "UseCaseGrid",
      "FAQ",
      "CTA",
      "Footer",
    ],
    optionalBlocks: ["ProblemSolution", "Testimonial", "Pricing"],
    fields: {
      pageMeta: {
        pageType: "[Page Type]",
        goal: "[Primary page goal]",
        audience: "[Primary audience]",
        primaryAction: "[Primary CTA]",
        seoPriority: "high",
        geoScope: "[Market or locale]",
        tone: "[Brand tone]",
      },
      content: {
        header: "blockFieldSchemas.Header.fields",
        hero: "blockFieldSchemas.LandingHero.fields",
        socialProof: "blockFieldSchemas.SocialProof.fields",
        featureGrid: "blockFieldSchemas.FeatureGrid.fields",
        faq: "blockFieldSchemas.FAQ.fields",
        cta: "blockFieldSchemas.CTA.fields",
        footer: "blockFieldSchemas.Footer.fields",
      },
    },
  },
  conversionCampaignPage: {
    template: "templates/conversion-campaign-page.md",
    pageType: "campaign-page",
    requiredBlocks: ["LandingHero", "ProblemSolution", "CTA", "Footer"],
    optionalBlocks: ["SocialProof", "FAQ", "Testimonial"],
    fields: {
      pageMeta: {
        pageType: "[Page Type]",
        goal: "[Campaign goal]",
        audience: "[Warm audience segment]",
        primaryAction: "[Primary CTA]",
        seoPriority: "medium-or-low",
        geoScope: "[Campaign market]",
        tone: "[Offer tone]",
      },
      content: {
        header: "blockFieldSchemas.Header.fields",
        hero: "blockFieldSchemas.LandingHero.fields",
        problemSolution: "blockFieldSchemas.ProblemSolution.fields",
        cta: "blockFieldSchemas.CTA.fields",
        footer: "blockFieldSchemas.Footer.fields",
      },
    },
  },
};

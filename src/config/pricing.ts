import type { PricingTier } from "@/types";

/**
 * Editable engagement configuration.
 * Adjust base figures, billing modes, features, and deliverables in one place.
 */
export const PRICING_CONFIG = {
  currency: "USD",
  note: "Configurable engagement tiers for demonstration. Final scope and pricing are tailored per project brief.",
  billingModes: [
    { label: "Fixed Project", value: "project" },
    { label: "Monthly Partner", value: "retainer" },
  ] as const,
  tiers: [
    {
      id: "starter",
      name: "STARTER",
      tagline: "For small businesses and landing pages.",
      description:
        "A focused, high-converting flagship site engineered for clarity, speed, and immediate credibility.",
      projectEstimate: 4500,
      monthlyRetainer: 2200,
      featured: false,
      timeline: "2 to 3 weeks",
      features: [
        "Custom art direction and responsive layout",
        "GSAP entrance and scroll choreography",
        "Semantic HTML and technical SEO setup",
        "Contact capture with schema validation",
      ],
      deliverables: [
        "1 to 3 core pages",
        "Next.js + Tailwind source code",
        "Production deployment & Core Web Vitals pass",
      ],
      ctaLabel: "Select Starter",
    },
    {
      id: "growth",
      name: "GROWTH",
      tagline: "For businesses requiring a custom website.",
      description:
        "A multi-page brand platform with interactive product storytelling, CMS integration, and custom motion.",
      projectEstimate: 11500,
      monthlyRetainer: 4800,
      featured: true,
      timeline: "4 to 6 weeks",
      features: [
        "Full design system and component library",
        "ScrollTrigger timelines and interactive UI",
        "CMS or headless commerce architecture",
        "Analytics, Open Graph, and sitemap automation",
      ],
      deliverables: [
        "Up to 10 bespoke pages",
        "Interactive case studies & calculators",
        "30 days post-launch optimization",
      ],
      ctaLabel: "Select Growth",
    },
    {
      id: "custom",
      name: "CUSTOM",
      tagline: "For advanced websites and web applications.",
      description:
        "Dedicated product design and full-stack engineering for interactive SaaS, WebGL experiences, and custom platforms.",
      projectEstimate: 24000,
      monthlyRetainer: 8500,
      customPricingLabel: "Custom Scope",
      featured: false,
      timeline: "6 to 12+ weeks",
      features: [
        "Interactive 3D / WebGL & bespoke tooling",
        "Full-stack React 19 + Next.js architecture",
        "Authentication, APIs, and database pipelines",
        "Dedicated senior design & engineering lead",
      ],
      deliverables: [
        "Architecture blueprint & design tokens",
        "Scalable application & automated test suite",
        "Ongoing SLA & roadmap sprints",
      ],
      ctaLabel: "Request Custom Scope",
    },
  ] satisfies PricingTier[],
};

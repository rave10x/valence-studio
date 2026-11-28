export type WorkCategory =
  | "All"
  | "Websites"
  | "E-commerce"
  | "Web Applications"
  | "Branding & Digital Experience";

export interface CaseStudyData {
  slug: "makhan" | "aurel" | "nexora" | "velocity";
  name: string;
  category: Exclude<WorkCategory, "All">;
  subCategory: string;
  year: string;
  coverImage: string;
  alt: string;
  galleryImages: string[];
  overview: string;
  challenge: string;
  strategy: string;
  designDirection: string;
  developmentProcess: string;
  stack: string[];
  outcome: string;
  metrics: { label: string; value: string }[];
  nextSlug: "makhan" | "aurel" | "nexora" | "velocity";
}

export const WORK_CATEGORIES: WorkCategory[] = [
  "All",
  "Websites",
  "E-commerce",
  "Web Applications",
  "Branding & Digital Experience",
];

export const CASE_STUDIES: CaseStudyData[] = [
  {
    slug: "makhan",
    name: "Makhan & Co.",
    category: "E-commerce",
    subCategory: "Premium Commerce / Brand Website",
    year: "2026",
    coverImage: "/images/project-makhan.webp",
    alt: "Stoneware ceramic vessels and botanical packaging on travertine stone for the Makhan & Co. concept",
    galleryImages: [
      "/images/project-makhan.webp",
      "/images/service-ecommerce.webp",
      "/images/service-web-design.webp",
    ],
    overview:
      "A demonstration e-commerce flagship concept for an artisanal botanical pantry label, uniting warm tactile editorial storytelling with instant digital merchandising.",
    challenge:
      "Specialty food and craft commerce brands frequently get forced into rigid retail grids that flatten texture, provenance, and packaging craft.",
    strategy:
      "Pair generous editorial negative space with frictionless single-screen variant selection and a zero-reload slide-over bag so shoppers move seamlessly from story to checkout.",
    designDirection:
      "Warm travertine neutrals anchored against deep obsidian contrast, tight editorial display headlines, and subtle tactile hover motion.",
    developmentProcess:
      "Engineered on Next.js App Router with WebP/AVIF asset pipelines, optimistic cart state management, and GSAP scroll-paced ingredient storytelling.",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Motion", "GSAP"],
    outcome:
      "Demonstrates how artisanal commerce can achieve sub-second visual stability and high-craft product discovery without sacrificing editorial restraint.",
    metrics: [
      { label: "Concept Classification", value: "Demo Storefront" },
      { label: "Architecture", value: "App Router + SSR" },
      { label: "Target LCP", value: "< 1.0s" },
    ],
    nextSlug: "aurel",
  },
  {
    slug: "aurel",
    name: "AUREL",
    category: "Branding & Digital Experience",
    subCategory: "Luxury Wedding Experience",
    year: "2026",
    coverImage: "/images/project-aurel.webp",
    alt: "Grand sandstone palace courtyard with white floral arches at twilight for the AUREL concept",
    galleryImages: [
      "/images/project-aurel.webp",
      "/images/about-sculpture.webp",
      "/images/process-design.webp",
    ],
    overview:
      "An atmospheric multi-day celebration concierge and digital invitation concept crafted for heritage architectural hospitality and destination ceremonies.",
    challenge:
      "Static PDF invitations fail to guide international guests smoothly through multi-venue itineraries, dress codes, travel logistics, and digital RSVPs.",
    strategy:
      "Structure the experience as paced editorial chapters with Lenis smooth scrolling, interactive schedule filters, and a validated guest RSVP workflow.",
    designDirection:
      "Architectural sandstone and ivory highlights framed in restrained dark contrast so evening palace photography commands the viewport.",
    developmentProcess:
      "Built with GSAP ScrollTrigger chapter reveals, Lenis momentum smoothing, and Zod-validated RSVP state handling.",
    stack: ["Next.js 16", "GSAP ScrollTrigger", "Lenis", "React Hook Form", "Zod"],
    outcome:
      "Demonstrates a cohesive, mobile-ready celebration experience where architectural pacing replaces static event brochures.",
    metrics: [
      { label: "Concept Classification", value: "Digital Invitation" },
      { label: "Motion Engine", value: "GSAP + Lenis" },
      { label: "Viewport Range", value: "360px to 4K" },
    ],
    nextSlug: "nexora",
  },
  {
    slug: "nexora",
    name: "NEXORA",
    category: "Web Applications",
    subCategory: "SaaS Dashboard",
    year: "2026",
    coverImage: "/images/project-nexora.webp",
    alt: "Angled dark studio desktop display rendering the NEXORA SaaS analytics dashboard",
    galleryImages: [
      "/images/project-nexora.webp",
      "/images/service-webapp.webp",
      "/images/process-develop.webp",
    ],
    overview:
      "A high-density cloud telemetry and analytics interface concept engineered for technical teams monitoring distributed services in real time.",
    challenge:
      "Operational dashboards often overwhelm engineers with saturated rainbow charts, sluggish table re-renders, and inconsistent keyboard navigation.",
    strategy:
      "Establish a calm obsidian visual hierarchy where electric lime signals only genuine anomalies, paired with instant keyboard filtering and crisp tabular numerals.",
    designDirection:
      "Monospaced telemetry labels, hairline surface borders, and disciplined contrast so complex time-series curves remain readable during incident triage.",
    developmentProcess:
      "Constructed with React 19 modular view components, hardware-accelerated vector charts, and Three.js spatial node accents.",
    stack: ["React 19", "TypeScript", "Tailwind v4", "Three.js", "Motion"],
    outcome:
      "Demonstrates how dense software tooling can feel calm, instantaneous, and visually unified with a studio-grade design system.",
    metrics: [
      { label: "Concept Classification", value: "SaaS Telemetry UI" },
      { label: "Runtime Target", value: "60 FPS UI" },
      { label: "Type Safety", value: "Strict TS" },
    ],
    nextSlug: "velocity",
  },
  {
    slug: "velocity",
    name: "VELOCITY",
    category: "Websites",
    subCategory: "Logistics & Shipping Website",
    year: "2026",
    coverImage: "/images/project-velocity.webp",
    alt: "Aerial dusk view of a modern container port and cargo vessels for the VELOCITY concept",
    galleryImages: [
      "/images/project-velocity.webp",
      "/images/process-launch.webp",
      "/images/service-seo-perf.webp",
    ],
    overview:
      "An enterprise global freight and maritime corridor showcase concept blending atmospheric aerial port photography with interactive route clarity.",
    challenge:
      "Industrial logistics sites commonly rely on dated corporate stock imagery and confusing quote forms that obscure global network capability.",
    strategy:
      "Lead with commanding aerial photography, pair it with interactive corridor previews, and route freight enquiries through a structured multi-step brief.",
    designDirection:
      "Deep maritime charcoal grading paired with high-visibility electric lime telemetry accents and authoritative grotesque display type.",
    developmentProcess:
      "Built on Next.js App Router with dynamic Three.js route visuals, responsive grid fallbacks, and validated quote routing.",
    stack: ["Next.js 16", "GSAP", "React Three Fiber", "Zod", "Tailwind CSS"],
    outcome:
      "Demonstrates an enterprise-ready digital flagship that communicates global operational scale with modern creative precision.",
    metrics: [
      { label: "Concept Classification", value: "Enterprise Web" },
      { label: "3D Integration", value: "R3F + Fallback" },
      { label: "Accessibility", value: "WCAG AA Contrast" },
    ],
    nextSlug: "makhan",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyData | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

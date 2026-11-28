import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    id: "website-design",
    number: "01",
    name: "Website Design",
    shortDescription:
      "Editorial layouts, strong typographic hierarchy, and brand systems built to hold attention from the first viewport.",
    deliverables: ["Art Direction", "Responsive Wireframes", "Component Systems"],
    visualType: "grid-wireframe",
    gridSpan: "md:col-span-6 lg:col-span-7",
  },
  {
    id: "custom-web-development",
    number: "02",
    name: "Custom Web Development",
    shortDescription:
      "Production Next.js, TypeScript, and GSAP builds written cleanly for speed, accessibility, and long-term maintainability.",
    deliverables: ["Next.js App Router", "GSAP Motion", "Clean TypeScript"],
    visualType: "code-architecture",
    gridSpan: "md:col-span-6 lg:col-span-5",
  },
  {
    id: "ecommerce-development",
    number: "03",
    name: "E-commerce Development",
    shortDescription:
      "Fast, tactile digital storefronts with fluid product discovery, frictionless carts, and conversion-focused checkout flows.",
    deliverables: ["Headless Storefronts", "Product Configurators", "Checkout UX"],
    visualType: "commerce-checkout",
    gridSpan: "md:col-span-6 lg:col-span-4",
  },
  {
    id: "web-applications",
    number: "04",
    name: "Web Applications",
    shortDescription:
      "Full-stack interactive software, client portals, and real-time dashboards crafted with desktop-grade responsiveness.",
    deliverables: ["SaaS Interfaces", "API Integration", "Role Workflows"],
    visualType: "app-telemetry",
    gridSpan: "md:col-span-6 lg:col-span-4",
  },
  {
    id: "ui-ux-design",
    number: "05",
    name: "UI/UX Design",
    shortDescription:
      "Human-centered interaction design, micro-physics, and validated user journeys that make complex products effortless.",
    deliverables: ["User Flows", "Interactive Prototypes", "Design Tokens"],
    visualType: "design-tokens",
    gridSpan: "md:col-span-6 lg:col-span-4",
  },
  {
    id: "website-optimization",
    number: "06",
    name: "Website Optimization",
    shortDescription:
      "Deep Core Web Vitals tuning, bundle trimming, image pipelines, and animation profiling so every page feels instant.",
    deliverables: ["LCP & INP Audits", "Asset Compression", "Zero Layout Shift"],
    visualType: "vitals-meter",
    gridSpan: "md:col-span-6 lg:col-span-5",
  },
  {
    id: "seo-technical-performance",
    number: "07",
    name: "SEO & Technical Performance",
    shortDescription:
      "Structured metadata, semantic markup, crawlable architecture, and clean indexing built directly into the codebase.",
    deliverables: ["Schema Markup", "Dynamic Sitemaps", "Semantic Structure"],
    visualType: "search-index",
    gridSpan: "md:col-span-6 lg:col-span-4",
  },
  {
    id: "website-maintenance",
    number: "08",
    name: "Website Maintenance",
    shortDescription:
      "Proactive dependency updates, uptime monitoring, security hardening, and rapid feature iterations after launch.",
    deliverables: ["24/7 Monitoring", "Security Patches", "Iterative Sprints"],
    visualType: "uptime-pulse",
    gridSpan: "md:col-span-6 lg:col-span-3",
  },
];

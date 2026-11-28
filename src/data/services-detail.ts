export interface ServiceDetailData {
  slug: string;
  number: string;
  name: string;
  eyebrow: string;
  headline: string;
  summary: string;
  description: string;
  image: string;
  alt: string;
  problemTitle: string;
  problemBody: string;
  solutionTitle: string;
  solutionBody: string;
  capabilities: { title: string; detail: string }[];
  demoMode:
    | "grid-tokens"
    | "ssr-pipeline"
    | "commerce-bag"
    | "telemetry-nodes"
    | "motion-curve"
    | "vitals-audit"
    | "uptime-sla";
  tools: string[];
  workflow: { step: string; title: string; detail: string }[];
  relatedProjectSlugs: string[];
  faq: { id: string; title: string; content: string }[];
}

export const SERVICE_DETAILS: ServiceDetailData[] = [
  {
    slug: "web-design",
    number: "01",
    name: "Website Design",
    eyebrow: "Art Direction & Editorial Layouts",
    headline: "FLAGSHIP WEBSITES DESIGNED TO COMMAND ATTENTION.",
    summary:
      "Distinctive visual systems, expressive typography, and responsive layouts tailored to your brand positioning.",
    description:
      "We treat every website as a purposeful digital flagship rather than a commodity brochure. Starting from typography, grid cadence, and visual storytelling, we craft interfaces that communicate authority in the very first viewport.",
    image: "/images/service-web-design.webp",
    alt: "Clean design workstation with cinema display showing web editorial layout and laptop code",
    problemTitle: "Generic templates make ambitious brands look interchangeable.",
    problemBody:
      "Off-the-shelf themes force your positioning into rigid layouts with predictable rhythms, weak typographic contrast, and forgettable visual hierarchy.",
    solutionTitle: "Bespoke editorial systems engineered around your narrative.",
    solutionBody:
      "We design custom grid architectures, calibrated dark or light color tokens, and art-directed media framing that make your product unmistakable.",
    capabilities: [
      { title: "Editorial Grid Systems", detail: "Asymmetric multi-column layouts engineered for scannability from 360px to 4K." },
      { title: "Expressive Typography", detail: "Carefully paired display, body, and monospace hierarchies with optical tracking." },
      { title: "Interactive Prototypes", detail: "Clickable responsive concepts tested with real copy before full engineering." },
      { title: "Visual Art Direction", detail: "Coordinated 3D compositions, photography treatments, and surface materiality." },
    ],
    demoMode: "grid-tokens",
    tools: ["Figma", "Tailwind CSS v4", "Space Grotesk", "Motion", "Three.js"],
    workflow: [
      { step: "01", title: "Brand & Content Audit", detail: "Align on positioning, messaging hierarchy, and visual references." },
      { step: "02", title: "Wireframe Architecture", detail: "Map page rhythm, conversion triggers, and responsive collapse rules." },
      { step: "03", title: "Visual System & Tokens", detail: "Lock typography, color palette, spacing scale, and interactive states." },
      { step: "04", title: "Motion Storyboard", detail: "Define intentional entrance choreography and micro-interactions." },
    ],
    relatedProjectSlugs: ["makhan", "aurel"],
    faq: [
      {
        id: "wd-1",
        title: "Do you design around our existing brand guidelines?",
        content: "Yes. We can extend an established brand book for the web or build a refreshed digital visual system from the ground up.",
      },
      {
        id: "wd-2",
        title: "Do we receive editable design files?",
        content: "Yes. Every design engagement includes organized Figma components, style tokens, and full documentation.",
      },
    ],
  },
  {
    slug: "web-development",
    number: "02",
    name: "Custom Web Development",
    eyebrow: "Full-Stack Next.js Engineering",
    headline: "CLEAN CODE THAT MOVES AT 60 FRAMES PER SECOND.",
    summary:
      "Production Next.js, React 19, TypeScript, and GSAP engineering built without bloated page builders.",
    description:
      "Great design collapses if the engineering behind it stutters. We write clean, strongly typed React and Next.js codebases with deterministic GSAP timelines, accessible semantic HTML, and zero-runtime-bloat styling.",
    image: "/images/process-develop.webp",
    alt: "Minimalist dark engineering workstation running component architecture",
    problemTitle: "Heavy builders and unoptimized scripts choke Core Web Vitals.",
    problemBody:
      "No-code exports and tangled plugin stacks cause layout shift, sluggish hydration, and fragile code that becomes expensive to extend.",
    solutionTitle: "Modular App Router builds with hardware-accelerated motion.",
    solutionBody:
      "We isolate client interactivity cleanly, stream server-rendered routes, and clean up every GSAP ScrollTrigger across transitions.",
    capabilities: [
      { title: "Next.js App Router", detail: "Server Components by default with clean dynamic routing and metadata." },
      { title: "GSAP & ScrollTrigger", detail: "Pinned storytelling, scroll-linked timelines, and reduced-motion fallbacks." },
      { title: "TypeScript Architecture", detail: "Typed configs, data schemas, and maintainable component boundaries." },
      { title: "CMS & API Integration", detail: "Sanity, Contentful, Stripe, or custom REST/GraphQL backends." },
    ],
    demoMode: "ssr-pipeline",
    tools: ["Next.js 16", "React 19", "TypeScript", "GSAP", "Lenis", "Zod"],
    workflow: [
      { step: "01", title: "Technical Blueprint", detail: "Define route structure, rendering strategy, and schema contracts." },
      { step: "02", title: "Component Engineering", detail: "Build accessible UI primitives and data-driven section modules." },
      { step: "03", title: "Motion Integration", detail: "Wire GSAP ScrollTrigger, Lenis smoothing, and Motion transitions." },
      { step: "04", title: "Cross-Browser QA", detail: "Verify hydration, keyboard navigation, and mobile viewport stability." },
    ],
    relatedProjectSlugs: ["velocity", "nexora"],
    faq: [
      {
        id: "dev-1",
        title: "Do we own the full source code?",
        content: "Yes. All repositories, components, and assets are delivered cleanly under your GitHub organization.",
      },
      {
        id: "dev-2",
        title: "Can our internal team maintain the codebase afterward?",
        content: "Yes. We structure projects around standard Next.js conventions, strict TypeScript, and documented configuration files.",
      },
    ],
  },
  {
    slug: "ecommerce",
    number: "03",
    name: "E-commerce Development",
    eyebrow: "High-Conversion Storefronts",
    headline: "DIGITAL STOREFRONTS BUILT FOR TACTILE DISCOVERY.",
    summary:
      "Custom headless commerce, instant filtering, fluid cart drawers, and frictionless checkout flows.",
    description:
      "Modern commerce lives or dies on speed and confidence. We pair editorial product storytelling with sub-second navigation, smart variant selection, and reliable payment integrations.",
    image: "/images/service-ecommerce.webp",
    alt: "Minimalist matte black timepiece resting on neutral textile surface in studio light",
    problemTitle: "Slow product grids and clunky checkouts leak revenue on mobile.",
    problemBody:
      "Cluttered storefronts bury product craft under popups while unoptimized images stall shoppers on cellular connections.",
    solutionTitle: "Editorial merchandising engineered around instant interaction.",
    solutionBody:
      "We combine WebP/AVIF media pipelines, optimistic cart state, and tactile micro-interactions that guide buyers smoothly to checkout.",
    capabilities: [
      { title: "Headless Storefronts", detail: "Shopify Storefront API, Medusa, or Stripe-backed Next.js commerce." },
      { title: "Product Configurators", detail: "Live variant swatches, bundle builders, and instant price recalculation." },
      { title: "Slide-Over Cart UX", detail: "Zero-reload bag updates, shipping thresholds, and express checkout." },
      { title: "Merchandising Motion", detail: "Hover imagery swaps, scroll-paced lookbooks, and tactile feedback." },
    ],
    demoMode: "commerce-bag",
    tools: ["Next.js", "Shopify API", "Stripe", "Motion", "Tailwind CSS"],
    workflow: [
      { step: "01", title: "Catalog Architecture", detail: "Structure collections, variants, pricing rules, and inventory hooks." },
      { step: "02", title: "Storefront UX", detail: "Design editorial PDPs, quick-add cards, and mobile thumb-zone carts." },
      { step: "03", title: "Checkout & Payments", detail: "Integrate tax, shipping logic, and secure payment gateways." },
      { step: "04", title: "Load & Conversion QA", detail: "Test edge caching, image ratios, and mobile checkout completion." },
    ],
    relatedProjectSlugs: ["makhan", "aurel"],
    faq: [
      {
        id: "ec-1",
        title: "Can you build on top of Shopify?",
        content: "Yes. We can connect a custom Next.js storefront to Shopify's Storefront API or craft a custom Liquid/Hydrogen build.",
      },
      {
        id: "ec-2",
        title: "How do you keep heavy product photography fast?",
        content: "We pair Next.js AVIF/WebP sizing with strict aspect-ratio locking and lazy loading below the fold.",
      },
    ],
  },
  {
    slug: "web-applications",
    number: "04",
    name: "Web Applications",
    eyebrow: "Interactive SaaS & Portals",
    headline: "SOFTWARE INTERFACES WITH CALM CLARITY AT SCALE.",
    summary:
      "Full-stack SaaS dashboards, client portals, and interactive tooling built with React 19 and TypeScript.",
    description:
      "When your interface IS the product, visual noise becomes operational friction. We engineer data-dense dashboards, real-time workflows, and custom web tools that remain intuitive under real workloads.",
    image: "/images/service-webapp.webp",
    alt: "Dark developer laptop screen showing structured frontend and TypeScript source code",
    problemTitle: "Complex workflows drown users in crowded tables and sluggish state.",
    problemBody:
      "Bolted-on admin UI libraries often create inconsistent keyboard behavior, layout jumps, and slow client-side state updates.",
    solutionTitle: "Focused product systems engineered for speed and legibility.",
    solutionBody:
      "We design cohesive state models, optimistic mutations, and crisp dark/light telemetry layouts backed by schema-validated APIs.",
    capabilities: [
      { title: "SaaS Dashboards", detail: "Real-time metrics, filtering, command palettes, and role views." },
      { title: "Schema-Safe Forms", detail: "Multi-step React Hook Form + Zod workflows with clear error recovery." },
      { title: "Custom Visualizations", detail: "Interactive SVG charts, Three.js scenes, and live status boards." },
      { title: "Auth & Role Pipelines", detail: "Protected routes, session validation, and clean API handlers." },
    ],
    demoMode: "telemetry-nodes",
    tools: ["React 19", "Next.js", "TypeScript", "Zod", "React Three Fiber"],
    workflow: [
      { step: "01", title: "Domain & Data Modeling", detail: "Define user roles, state machines, and API boundaries." },
      { step: "02", title: "Interface System", detail: "Build accessible controls, dialogs, and dense data views." },
      { step: "03", title: "Full-Stack Wiring", detail: "Connect validated endpoints, persistence, and error states." },
      { step: "04", title: "Stress & Accessibility QA", detail: "Verify keyboard control, loading skeletons, and edge cases." },
    ],
    relatedProjectSlugs: ["nexora", "velocity"],
    faq: [
      {
        id: "wa-1",
        title: "Can you integrate with an existing REST or GraphQL API?",
        content: "Yes. We build typed API adapters and server actions that plug cleanly into your existing backend infrastructure.",
      },
      {
        id: "wa-2",
        title: "Do you handle authentication and database setup?",
        content: "Yes, we regularly wire modern auth and Postgres/MongoDB data layers alongside Next.js frontends.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    number: "05",
    name: "UI/UX Design",
    eyebrow: "Product & Interaction Design",
    headline: "EVERY MICRO-INTERACTION DESIGNED WITH INTENT.",
    summary:
      "Human-centered user journeys, interactive component states, and scalable design systems.",
    description:
      "Thoughtful UX removes hesitation. We map real user intent from entry to conversion, refining spacing, contrast, feedback, and tactile motion so every interaction feels natural.",
    image: "/images/process-design.webp",
    alt: "Architectural design desk with calibrated display showing layout grid geometry",
    problemTitle: "Disjointed UI states confuse users and erode product trust.",
    problemBody:
      "Missing loading feedback, unclear validation, and inconsistent component spacing force users to guess how an interface works.",
    solutionTitle: "Unified component systems covering every state and gesture.",
    solutionBody:
      "We craft interactive prototypes with explicit hover, focus, active, loading, empty, and error behaviors baked into reusable tokens.",
    capabilities: [
      { title: "User Flow Mapping", detail: "Friction audits and streamlined task paths for higher completion." },
      { title: "Design Token Systems", detail: "Consistent radii, elevation, contrast, and spacing scales." },
      { title: "Spring Micro-Physics", detail: "Intentional tactile feedback that communicates state changes." },
      { title: "WCAG AA Accessibility", detail: "Verified contrast ratios, focus rings, and reduced-motion support." },
    ],
    demoMode: "motion-curve",
    tools: ["Figma", "Motion for React", "Radix Primitives", "WCAG Contrast"],
    workflow: [
      { step: "01", title: "Heuristic & UX Audit", detail: "Identify drop-off points, cognitive load, and accessibility gaps." },
      { step: "02", title: "Journey Architecture", detail: "Simplify navigation, forms, and information hierarchy." },
      { step: "03", title: "Component & Motion Kit", detail: "Design every interactive variant and spring timing curve." },
      { step: "04", title: "Developer Handoff", detail: "Deliver pixel-accurate specs or build directly in React/Tailwind." },
    ],
    relatedProjectSlugs: ["aurel", "nexora"],
    faq: [
      {
        id: "ux-1",
        title: "Can we engage you purely for UI/UX design?",
        content: "Yes. While most clients partner with us for end-to-end design and build, we also deliver standalone design systems and UX audits.",
      },
      {
        id: "ux-2",
        title: "How do you validate usability before launch?",
        content: "We test interactive prototypes across real mobile and desktop viewports, auditing contrast, tap targets, and keyboard navigation.",
      },
    ],
  },
  {
    slug: "seo-performance",
    number: "06",
    name: "SEO & Technical Performance",
    eyebrow: "Core Web Vitals & Search Equity",
    headline: "SPEED AND SEARCH ARCHITECTURE ENGINEERED AT THE ROOT.",
    summary:
      "Core Web Vitals optimization, semantic HTML, structured metadata, and sub-second page delivery.",
    description:
      "Search visibility and runtime performance are architectural concerns, not last-minute plugins. We tune rendering pipelines, asset compression, and semantic schemas so search engines and visitors experience instant clarity.",
    image: "/images/service-seo-perf.webp",
    alt: "Dark web performance telemetry dashboard tracking page load and start render timing",
    problemTitle: "Slow bundles and sloppy markup cap organic reach and conversions.",
    problemBody:
      "Render-blocking JavaScript, un-sized images, and broken heading hierarchies silently penalize rankings and bounce impatient visitors.",
    solutionTitle: "Clean SSR delivery, structured schemas, and strict CWV budgets.",
    solutionBody:
      "We optimize fonts, code-split heavy 3D modules, automate sitemaps and Open Graph tags, and tune LCP, INP, and CLS.",
    capabilities: [
      { title: "Core Web Vitals Tuning", detail: "Bundle trimming, font subsetting, and priority image preloading." },
      { title: "Technical SEO Foundations", detail: "Semantic landmarks, canonical tags, sitemaps, and robots rules." },
      { title: "Structured Data (JSON-LD)", detail: "Rich schema markup for services, articles, and organization identity." },
      { title: "Zero-CLS Media Pipelines", detail: "Explicit aspect ratios and WebP/AVIF asset optimization." },
    ],
    demoMode: "vitals-audit",
    tools: ["Lighthouse", "Next.js Metadata API", "Sharp", "Schema.org", "Bundle Analyzer"],
    workflow: [
      { step: "01", title: "Baseline Profiling", detail: "Measure LCP, INP, CLS, bundle weight, and crawl health." },
      { step: "02", title: "Render & Asset Optimization", detail: "Code-split heavy client bundles and compress media." },
      { step: "03", title: "Semantic & Schema Pass", detail: "Fix heading hierarchy, metadata, and structured data." },
      { step: "04", title: "Verification Report", detail: "Confirm clean crawlability and repeatable performance benchmarks." },
    ],
    relatedProjectSlugs: ["velocity", "makhan"],
    faq: [
      {
        id: "seo-1",
        title: "Will a site redesign hurt our existing Google rankings?",
        content: "No, when handled carefully. We preserve URL equity, implement 301 redirect maps, and improve crawlable semantics.",
      },
      {
        id: "seo-2",
        title: "Do animations hurt Core Web Vitals?",
        content: "Not when engineered on GPU-composited properties (transform and opacity) with dynamic loading for heavy canvases.",
      },
    ],
  },
  {
    slug: "website-maintenance",
    number: "07",
    name: "Website Maintenance",
    eyebrow: "Retainers & Long-Term Care",
    headline: "RELIABLE ENGINEERING LONG AFTER LAUNCH DAY.",
    summary:
      "Proactive security updates, uptime monitoring, regression testing, and iterative feature sprints.",
    description:
      "A flagship website is a living product. We stay on as your technical partner to keep dependencies current, ship landing pages for new campaigns, and guard performance as content grows.",
    image: "/images/service-maintenance.webp",
    alt: "Matte black data center server cabinets wired with fiber optic cabling",
    problemTitle: "Neglected sites degrade quietly through stale packages and ad-hoc edits.",
    problemBody:
      "Without structured upkeep, quick hotfixes introduce layout bugs, security alerts, and slowing page loads over time.",
    solutionTitle: "Structured monthly retainers with predictable turnaround.",
    solutionBody:
      "We run regular dependency audits, automated browser checks, and priority sprint blocks whenever your team needs new features.",
    capabilities: [
      { title: "Security & Dependency Audits", detail: "Controlled Next.js, React, and package upgrades without regressions." },
      { title: "Uptime & Error Telemetry", detail: "Proactive monitoring across APIs, forms, and edge deployments." },
      { title: "Iterative Feature Sprints", detail: "New campaign pages, A/B experiments, and CMS extensions." },
      { title: "Quarterly Performance Sweeps", detail: "Ongoing Lighthouse and image hygiene as assets scale." },
    ],
    demoMode: "uptime-sla",
    tools: ["Vercel", "Playwright", "GitHub Actions", "Sentry Hooks", "Next.js"],
    workflow: [
      { step: "01", title: "Codebase Onboarding", detail: "Audit existing dependencies, hosting, and monitoring alerts." },
      { step: "02", title: "Baseline Hardening", detail: "Establish automated build checks and backup workflows." },
      { step: "03", title: "Monthly Care Cadence", detail: "Ship updates, performance checks, and requested enhancements." },
      { step: "04", title: "Transparent Reporting", detail: "Clear changelog summaries for every shipped update." },
    ],
    relatedProjectSlugs: ["nexora", "makhan"],
    faq: [
      {
        id: "mnt-1",
        title: "Do you maintain sites built by other agencies?",
        content: "Yes, after an initial technical audit to confirm stack compatibility (Next.js, React, or modern headless stacks).",
      },
      {
        id: "mnt-2",
        title: "Are maintenance plans locked into long contracts?",
        content: "No. Monthly partner plans can scale up during launches or pause with 30 days' notice.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetailData | undefined {
  return SERVICE_DETAILS.find((s) => s.slug === slug);
}

export const ABOUT_PRINCIPLES = [
  {
    number: "01",
    title: "Substance before decoration",
    body: "Motion and 3D exist to clarify hierarchy, guide attention, and communicate state, never to distract from weak structure.",
  },
  {
    number: "02",
    title: "Designers and engineers ship together",
    body: "Nothing gets lost in translation between Figma and production because the same craft standards govern typography, tokens, and runtime code.",
  },
  {
    number: "03",
    title: "Performance is a design material",
    body: "A layout that stutters on mobile or shifts during hydration is unfinished. Speed and responsiveness are sculpted from day one.",
  },
  {
    number: "04",
    title: "Transparent milestones",
    body: "Every engagement runs on clear weekly staging previews, plain language deliverables, and source code you own completely.",
  },
];

export const FULL_PROCESS_STEPS = [
  {
    id: "discovery",
    number: "01",
    title: "Discovery",
    timeline: "Week 1",
    summary: "Aligning on business goals, audience intent, and existing technical constraints.",
    explanation:
      "We begin by auditing your current web presence, product positioning, user friction points, and search equity. Before sketching layouts, we document what must change and how success will be measured.",
    deliverables: ["Stakeholder Workshop Notes", "Technical & SEO Audit", "Project Scope Charter"],
    image: "/images/process-discover.webp",
    alt: "Architectural grid blueprint with geometric wireframe overlays",
  },
  {
    id: "strategy",
    number: "02",
    title: "Strategy",
    timeline: "Week 1–2",
    summary: "Defining information architecture, sitemap hierarchy, and conversion pathways.",
    explanation:
      "We translate discovery findings into clear site maps, page-by-page narrative arcs, and component requirements so every section earns its place on the page.",
    deliverables: ["Sitemap & User Flows", "Content Hierarchy Matrix", "Stack Architecture Plan"],
    image: "/images/process-strategy.webp",
    alt: "Design system color swatch index and tablet wireframing desk",
  },
  {
    id: "design",
    number: "03",
    title: "Design",
    timeline: "Week 2–3",
    summary: "Establishing visual direction, typography, interactive states, and motion feel.",
    explanation:
      "We craft calibrated color tokens, responsive grid compositions, custom 3D or photographic direction, and interactive prototypes covering desktop, tablet, and mobile breakpoints.",
    deliverables: ["Visual Direction & Tokens", "Responsive UI Screens", "Motion & Interaction Spec"],
    image: "/images/process-design.webp",
    alt: "Dark studio design desk displaying geometric layout blocks",
  },
  {
    id: "development",
    number: "04",
    title: "Development",
    timeline: "Week 3–5",
    summary: "Building accessible, type-safe Next.js code with GSAP and React Three Fiber.",
    explanation:
      "We build modular server-first Next.js routes, strongly typed data configs, schema-validated forms, and hardware-accelerated GSAP/Motion timelines tested continuously on staging.",
    deliverables: ["Next.js + TypeScript Repo", "GSAP & Motion System", "CMS / API Wiring"],
    image: "/images/process-develop.webp",
    alt: "Minimalist engineering workstation running component architecture",
  },
  {
    id: "testing",
    number: "05",
    title: "Testing",
    timeline: "Week 5–6",
    summary: "Verifying responsiveness, accessibility, hydration integrity, and browser stability.",
    explanation:
      "Every route is audited across 360px mobile to 1440px desktop viewports in real Chromium browsers, checking zero horizontal overflow, form validation, keyboard navigation, and console cleanliness.",
    deliverables: ["Cross-Viewport QA Pass", "Accessibility & Contrast Check", "Lighthouse Profiling"],
    image: "/images/process-testing.webp",
    alt: "Laptop and smartphone side-by-side responsive device testing in studio",
  },
  {
    id: "launch",
    number: "06",
    title: "Launch",
    timeline: "Week 6",
    summary: "Deploying cleanly to edge hosting with automated sitemaps, SSL, and redirects.",
    explanation:
      "We verify Open Graph previews, robots.txt, dynamic sitemaps, DNS propagation, and zero-downtime edge deployment so launch day feels calm and predictable.",
    deliverables: ["Edge Production Deploy", "SEO & Redirect Verification", "Launch Checklist Sign-off"],
    image: "/images/process-launch.webp",
    alt: "Geodesic orbital connectivity visualization with electric lime trajectories",
  },
  {
    id: "support",
    number: "07",
    title: "Support",
    timeline: "Ongoing",
    summary: "Sustaining speed, security, and iterative product growth post-launch.",
    explanation:
      "After launch, we offer walkthrough documentation for your team or stay embedded via monthly partner sprints to ship new features, updates, and performance checks.",
    deliverables: ["Repository & Token Docs", "Dependency & Security Care", "Iterative Growth Sprints"],
    image: "/images/process-support.webp",
    alt: "Backlit aluminum laptop edge gleaming in a dark studio environment",
  },
];

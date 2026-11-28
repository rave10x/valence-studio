export type JournalCategory = "All" | "Motion" | "Performance" | "Architecture" | "Design Systems";

export interface JournalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  codeSnippet?: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<JournalCategory, "All">;
  publishedAt: string;
  readingTime: string;
  author: {
    name: string;
    role: string;
  };
  coverImage: string;
  alt: string;
  featured?: boolean;
  sections: JournalSection[];
}

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  "All",
  "Motion",
  "Performance",
  "Architecture",
  "Design Systems",
];

/**
 * Local structured journal articles.
 * Designed so a headless CMS adapter (Sanity/Contentful/MDX) can drop into getJournalArticles().
 */
export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "choreographing-scroll-motion-without-layout-shift",
    title: "Choreographing GSAP Scroll Motion Without Hurting Core Web Vitals",
    excerpt:
      "How to combine Lenis momentum scrolling, GSAP ScrollTrigger timelines, and GPU-composited properties while keeping CLS near zero.",
    category: "Motion",
    publishedAt: "November 2026",
    readingTime: "6 min read",
    author: { name: "Valence Editorial", role: "Motion Engineering" },
    coverImage: "/images/journal-motion.webp",
    alt: "Long-exposure optical light trails curving across a dark frame",
    featured: true,
    sections: [
      {
        id: "motion-budget",
        heading: "1. Animate Transform and Opacity Only",
        paragraphs: [
          "Browser layout recalculations are the primary reason scroll-linked animations feel heavy on mid-range laptops and phones. Animating width, height, or top forces the browser to reflow neighboring elements every frame.",
          "By locking every GSAP tween and Motion spring to transform (x, y, scale, rotate) and opacity, animations remain isolated to the compositor thread.",
        ],
      },
      {
        id: "lenis-sync",
        heading: "2. Synchronizing Lenis With ScrollTrigger",
        paragraphs: [
          "When smooth scrolling runs independently from GSAP's ticker, pinned sections and scrubbed timelines drift by one or two frames. Connecting Lenis directly to gsap.ticker and disabling lag smoothing eliminates jitter.",
        ],
        codeSnippet: `lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);`,
      },
      {
        id: "cleanup",
        heading: "3. Multi-Page Cleanup Discipline",
        paragraphs: [
          "In Next.js App Router transitions, always scope GSAP inside useGSAP({ scope: ref }) and call ScrollTrigger.refresh() after template transitions mount so triggers never hold stale coordinates.",
        ],
      },
    ],
  },
  {
    slug: "sub-second-nextjs-flagships-with-3d-scenes",
    title: "Shipping Sub-Second Next.js Flagships Even With Three.js",
    excerpt:
      "Dynamic client islands, pre-rendered WebP studio plates, and hardware fallbacks let WebGL enhance a hero without delaying First Contentful Paint.",
    category: "Performance",
    publishedAt: "November 2026",
    readingTime: "5 min read",
    author: { name: "Valence Editorial", role: "Frontend Architecture" },
    coverImage: "/images/journal-performance.webp",
    alt: "Precision optical camera lens aperture blades photographed in dark studio light",
    sections: [
      {
        id: "ssr-first",
        heading: "1. Never Gate First Paint Behind WebGL",
        paragraphs: [
          "Loading Three.js synchronously inside a hero blocks JavaScript parsing on slower mobile devices. Instead, render a crisp prioritized WebP composition immediately on the server, then layer the dynamic React Three Fiber canvas asynchronously on capable viewports.",
        ],
      },
      {
        id: "mobile-fallback",
        heading: "2. Respect Device Constraints and Reduced Motion",
        paragraphs: [
          "Skipping heavy real-time WebGL canvases below 1024px or when prefers-reduced-motion is enabled preserves battery life and eliminates frame drops on handheld screens.",
        ],
      },
    ],
  },
  {
    slug: "design-tokens-for-dark-editorial-interfaces",
    title: "Calibrating Contrast and Tokens for Dark Editorial Interfaces",
    excerpt:
      "Why deep charcoal (#101110), warm bone white (#F5F5EF), and single-accent electric lime (#C5F36B) outperform generic pure-black and neon gradients.",
    category: "Design Systems",
    publishedAt: "October 2026",
    readingTime: "4 min read",
    author: { name: "Valence Editorial", role: "Design Systems" },
    coverImage: "/images/journal-systems.webp",
    alt: "Monochrome architectural facade built from alternating modular rectangular stone tiles",
    sections: [
      {
        id: "contrast-calibration",
        heading: "1. Warm Neutrals Reduce Halation",
        paragraphs: [
          "Pure #FFFFFF text against #000000 creates harsh optical glare on OLED screens. Shifting slightly to warm bone (#F5F5EF) over charcoal obsidian (#101110) softens contrast while remaining well above WCAG AAA legibility thresholds.",
        ],
      },
      {
        id: "accent-restraint",
        heading: "2. Discipline Around a Single Saturated Accent",
        paragraphs: [
          "Electric lime (#C5F36B) carries immense visual weight. Reserving it strictly for primary CTAs, active navigation markers, and telemetry highlights directs user focus without visual fatigue.",
        ],
      },
    ],
  },
  {
    slug: "structuring-app-router-sites-for-long-term-scale",
    title: "Structuring Next.js App Router Codebases Beyond Launch Day",
    excerpt:
      "Separating typed content configs from modular UI sections keeps marketing sites easy to extend into full web applications.",
    category: "Architecture",
    publishedAt: "October 2026",
    readingTime: "5 min read",
    author: { name: "Valence Editorial", role: "Systems Engineering" },
    coverImage: "/images/journal-architecture.webp",
    alt: "Dark steel-and-glass architectural grid window backlit by daylight silhouettes",
    sections: [
      {
        id: "typed-configs",
        heading: "1. Single Source of Truth for Pricing and Services",
        paragraphs: [
          "Hardcoding pricing tables and service features inside JSX creates drift between homepage previews, pricing calculators, and contact dropdowns. Centralizing typed records under src/config and src/data keeps every route synchronized.",
        ],
      },
      {
        id: "schema-contracts",
        heading: "2. Shared Validation Across Client and Server",
        paragraphs: [
          "Using Zod schemas in both React Hook Form and Next.js Route Handlers guarantees identical field validation whether triggered interactively in the browser or directly over HTTP.",
        ],
      },
    ],
  },
  {
    slug: "interactive-micro-controls-that-earn-their-place",
    title: "When Interactive Controls Improve Comprehension Over Static Text",
    excerpt:
      "Turning pricing tiers, device responsiveness, and workflow steps into tactile controls gives buyers immediate confidence.",
    category: "Design Systems",
    publishedAt: "September 2026",
    readingTime: "4 min read",
    author: { name: "Valence Editorial", role: "Interaction Design" },
    coverImage: "/images/service-web-design.webp",
    alt: "Studio display and laptop workstation displaying modern interface design",
    sections: [
      {
        id: "show-not-tell",
        heading: "1. Replace Generic Claims With Playable Proof",
        paragraphs: [
          "Claiming a site is responsive means little compared to letting a visitor tap between Phone, Tablet, and Desktop inside a live Device Switcher and watch the layout genuinely reflow.",
        ],
      },
    ],
  },
  {
    slug: "why-every-agency-build-needs-browser-qc",
    title: "Why Automated Browser QC Catches What TypeScript Cannot",
    excerpt:
      "Running headless Chromium checks across 360px to 1440px catches horizontal overflow, lazy-image issues, and broken focus rings before launch.",
    category: "Performance",
    publishedAt: "September 2026",
    readingTime: "4 min read",
    author: { name: "Valence Editorial", role: "Quality Engineering" },
    coverImage: "/images/process-testing.webp",
    alt: "Cross-device testing workflow on laptop and mobile phone",
    sections: [
      {
        id: "real-rendering",
        heading: "1. Compile Checks Are Only Half the Story",
        paragraphs: [
          "A clean build never guarantees zero horizontal overflow at 360px or valid hydration on dynamic client trees. Scripted Playwright sweeps across every route make visual and console integrity repeatable.",
        ],
      },
    ],
  },
];

export function getJournalArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}

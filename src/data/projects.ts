import type { ProjectItem } from "@/types";

export const PROJECTS: ProjectItem[] = [
  {
    id: "makhan-co",
    slug: "makhan-co",
    name: "Makhan & Co.",
    category: "Premium Commerce / Brand Website",
    year: "2026",
    shortDescription:
      "Tactile editorial storefront concept for small-batch botanical pantry goods, pairing warm stone photography with instant cart transitions.",
    challenge:
      "Artisanal food brands often get boxed into rigid templates that flatten the craft behind their ingredients and packaging.",
    solution:
      "Designed an asymmetric product showcase with scroll-paced ingredient storytelling, subtle hover reveals, and a zero-reload drawer checkout.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    demoMetrics: [
      { label: "Target LCP (Demo)", value: "0.9s" },
      { label: "Lighthouse Target", value: "99/100" },
      { label: "Scope", value: "Storefront Concept" },
    ],
    image: "/images/project-makhan.webp",
    alt: "Minimalist stoneware ceramic vessels and organic packaging on a travertine plinth for the Makhan & Co. concept",
    aspect: "aspect-[4/3]",
    isDemoConcept: true,
  },
  {
    id: "aurel",
    slug: "aurel",
    name: "AUREL",
    category: "Luxury Wedding Experience",
    year: "2026",
    shortDescription:
      "Bespoke digital invitation and multi-day celebration concierge for a heritage palace wedding, crafted with restrained gold and ivory pacing.",
    challenge:
      "Replace generic PDF invites with an atmospheric digital experience that guides international guests through venues, attire, and RSVPs.",
    solution:
      "Built chapter-based scroll choreography, interactive itinerary cards, and a tailored guest RSVP workflow designed for mobile and desktop.",
    stack: ["Next.js", "GSAP ScrollTrigger", "Lenis", "Zod"],
    demoMetrics: [
      { label: "Experience Format", value: "Interactive Invite" },
      { label: "Motion Engine", value: "GSAP + Lenis" },
      { label: "Scope", value: "Editorial Concept" },
    ],
    image: "/images/project-aurel.webp",
    alt: "Symmetrical sandstone palace courtyard with white floral arches at twilight for the AUREL luxury wedding concept",
    aspect: "aspect-[4/3]",
    isDemoConcept: true,
  },
  {
    id: "nexora",
    slug: "nexora",
    name: "NEXORA",
    category: "SaaS Dashboard",
    year: "2026",
    shortDescription:
      "High-density dark telemetry interface concept for cloud infrastructure teams, balancing real-time signal clarity with calm typography.",
    challenge:
      "Infrastructure dashboards frequently overwhelm operators with competing colors and noisy charts during incident triage.",
    solution:
      "Created a disciplined obsidian surface system with electric lime anomaly markers, keyboard command navigation, and hardware-accelerated charts.",
    stack: ["React 19", "TypeScript", "Tailwind v4", "Three.js"],
    demoMetrics: [
      { label: "Frame Budget", value: "60 fps" },
      { label: "UI System", value: "Dark Telemetry" },
      { label: "Scope", value: "Product Concept" },
    ],
    image: "/images/project-nexora.webp",
    alt: "Angled dark studio desktop display rendering the NEXORA dark-mode SaaS analytics interface with lime curves",
    aspect: "aspect-[4/3]",
    isDemoConcept: true,
  },
  {
    id: "velocity",
    slug: "velocity",
    name: "VELOCITY",
    category: "Logistics & Shipping Website",
    year: "2026",
    shortDescription:
      "Global freight and maritime corridor showcase combining aerial port photography with interactive route and shipment inspection.",
    challenge:
      "Communicate enterprise freight reliability and global port coverage without resorting to dated corporate tables or stock graphics.",
    solution:
      "Engineered a high-contrast dark editorial experience featuring interactive route tracking previews, clear capability tiers, and instant quote routing.",
    stack: ["Next.js", "GSAP", "React Hook Form", "React Three Fiber"],
    demoMetrics: [
      { label: "Corridors Modeled", value: "24 Routes" },
      { label: "Architecture", value: "App Router SSR" },
      { label: "Scope", value: "Enterprise Concept" },
    ],
    image: "/images/project-velocity.webp",
    alt: "Aerial dusk view of a modern container port and cargo ships in atmospheric fog for the VELOCITY logistics concept",
    aspect: "aspect-[4/3]",
    isDemoConcept: true,
  },
];

import type { ProcessStep } from "@/types";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "discover",
    stepNumber: "01",
    title: "Discover",
    summary: "Understanding your business, goals and users.",
    details:
      "We audit your positioning, audience behavior, and technical constraints before drawing a single wireframe, turning vague objectives into a sharp roadmap.",
    deliverables: ["Stakeholder Alignment", "Information Architecture", "Technical Spec"],
    image: "/images/process-discover.webp",
    alt: "Architectural grid blueprint with geometric wireframe overlays and precision drafting tools",
  },
  {
    id: "design",
    stepNumber: "02",
    title: "Design",
    summary: "Creating the visual direction and user experience.",
    details:
      "We establish typography, color calibration, component states, and motion choreography in high-contrast prototypes built around real content.",
    deliverables: ["Visual Identity", "Interactive Prototypes", "Motion Storyboard"],
    image: "/images/process-design.webp",
    alt: "Minimalist dark studio design desk displaying layout blocks and tactile swatches",
  },
  {
    id: "develop",
    stepNumber: "03",
    title: "Develop",
    summary: "Building fast, responsive and scalable websites.",
    details:
      "We engineer modular Next.js, TypeScript, and GSAP/Motion components with strict accessibility, clean state boundaries, and fluid responsiveness.",
    deliverables: ["Production Codebase", "GSAP & 3D Integration", "Responsive QA"],
    image: "/images/process-develop.webp",
    alt: "Modern dark engineering workstation with ultrawide monitor showing geometric component architecture",
  },
  {
    id: "launch",
    stepNumber: "04",
    title: "Launch",
    summary: "Testing, optimization and deployment.",
    details:
      "We benchmark Core Web Vitals, verify SEO metadata and form pipelines across devices, and ship cleanly to edge hosting with clear handoff docs.",
    deliverables: ["Lighthouse Audit", "SEO & Sitemap Check", "Zero-Downtime Ship"],
    image: "/images/process-launch.webp",
    alt: "Abstract geodesic orbital network with luminous electric lime trajectories in obsidian space",
  },
];

import type { DifferentiatorItem, StatItem } from "@/types";

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    id: "design-led",
    number: "01",
    title: "Design-led development",
    description:
      "Designers and engineers collaborate inside the same codebase so typography, spacing, and micro-motion survive intact to production.",
    metricLabel: "Craft Standard",
    metricValue: "Pixel-accurate",
    variant: "design",
  },
  {
    id: "performance-first",
    number: "02",
    title: "Performance-first engineering",
    description:
      "GPU-composited animations, dynamic 3D code splitting, and zero-bloat bundles ensure dramatic visuals never stall real user interactions.",
    metricLabel: "Runtime Budget",
    metricValue: "60 FPS / <1s LCP",
    variant: "performance",
  },
  {
    id: "responsive-everywhere",
    number: "03",
    title: "Responsive across every device",
    description:
      "Every interaction works naturally across desktop pointers, tablets, and 360px mobile viewports without hover-only traps or overflow.",
    metricLabel: "Viewport Range",
    metricValue: "360px to 4K",
    variant: "responsive",
  },
  {
    id: "built-to-scale",
    number: "04",
    title: "Built to scale with your business",
    description:
      "Typed data configs, reusable component tokens, and clean App Router modules let your site grow from launch day into a full platform.",
    metricLabel: "Architecture",
    metricValue: "Modular & Typed",
    variant: "scale",
  },
];

/**
 * Editable studio benchmark values (demo placeholders).
 * Replace with verified studio telemetry when live metrics are connected.
 */
export const STUDIO_STATS: StatItem[] = [
  {
    id: "projects-delivered",
    label: "Projects delivered (demo target)",
    value: 42,
    suffix: "+",
    note: "Configurable studio milestone",
  },
  {
    id: "technologies-used",
    label: "Core technologies mastered",
    value: 18,
    suffix: "+",
    note: "Next.js, GSAP, Three.js & TypeScript",
  },
  {
    id: "performance-target",
    label: "Performance-focused score target",
    value: 99,
    suffix: "/100",
    note: "Core Web Vitals benchmark",
  },
  {
    id: "client-satisfaction",
    label: "Client satisfaction benchmark",
    value: 98,
    suffix: "%",
    note: "Sample feedback target",
  },
];

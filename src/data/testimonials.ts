import type { SampleTestimonial } from "@/types";

/**
 * Clearly labeled sample testimonials for demonstration during development.
 * Replace with genuine verified client reviews before production launch.
 */
export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: "sample-1",
    name: "Ananya Verma",
    role: "Creative Lead (Sample)",
    company: "Makhan & Co. Concept",
    quote:
      "The **rhythm and restraint** across our storefront concept made every product feel intentional and effortless to explore.",
    avatar: "/images/avatar-sample-1.webp",
    rating: 5,
    metric: {
      label: "Sample LCP benchmark",
      suffix: "ms",
      value: 840,
    },
  },
  {
    id: "sample-2",
    name: "Lukas Meyer",
    role: "VP of Product (Sample)",
    company: "NEXORA Concept",
    quote:
      "Every transition serves a purpose. Complex telemetry became **calm, scannable, and genuinely fast** on every screen size.",
    avatar: "/images/avatar-sample-2.webp",
    rating: 5,
    metric: {
      label: "Sample Lighthouse target",
      suffix: "/100",
      value: 99,
    },
  },
  {
    id: "sample-3",
    name: "Mei Lin",
    role: "Head of Digital (Sample)",
    company: "VELOCITY Concept",
    quote:
      "From architectural discovery to final deployment, the engineering discipline matched the **sharpness of the visual direction**.",
    avatar: "/images/avatar-sample-3.webp",
    rating: 5,
    metric: {
      label: "Sample launch timeline",
      suffix: " wks",
      value: 5,
    },
  },
];

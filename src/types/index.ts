export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  shortDescription: string;
  deliverables: string[];
  visualType:
    | "grid-wireframe"
    | "code-architecture"
    | "commerce-checkout"
    | "app-telemetry"
    | "design-tokens"
    | "vitals-meter"
    | "search-index"
    | "uptime-pulse";
  gridSpan: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  year: string;
  shortDescription: string;
  challenge: string;
  solution: string;
  stack: string[];
  demoMetrics: { label: string; value: string }[];
  image: string;
  alt: string;
  aspect: string;
  isDemoConcept: boolean;
}

export interface DifferentiatorItem {
  id: string;
  number: string;
  title: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  variant: "design" | "performance" | "responsive" | "scale";
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  summary: string;
  details: string;
  deliverables: string[];
  image: string;
  alt: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  note: string;
}

export interface SampleTestimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  rating: number;
  metric: {
    label: string;
    prefix?: string;
    suffix?: string;
    value: number;
  };
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  description: string;
  monthlyRetainer: number;
  projectEstimate: number;
  customPricingLabel?: string;
  featured: boolean;
  timeline: string;
  features: string[];
  deliverables: string[];
  ctaLabel: string;
}

export interface FaqEntry {
  id: string;
  title: string;
  content: string;
}

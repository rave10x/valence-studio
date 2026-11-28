import type { NavLink } from "@/types";

export const SITE_CONFIG = {
  name: "VALENCE",
  legalName: "Valence Digital Studio",
  tagline: "Architecture, Motion & High-Performance Web Engineering",
  description:
    "We design and develop high-performance websites and digital products that turn ambitious ideas into meaningful online experiences.",
  url: "https://valencestudio.dev",
  email: "hello@valencestudio.dev",
  availability: "Available for projects",
  location: "Remote Worldwide",
  responseWindow: "Replies within 1 business day",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Process", href: "/process" },
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Journal", href: "/journal" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  tickerKeywords: [
    "STRATEGY",
    "DESIGN",
    "DEVELOPMENT",
    "EXPERIENCE",
    "PERFORMANCE",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "X / Twitter", href: "https://x.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
  ],
  footerServices: [
    { label: "Website Design", href: "/services/web-design" },
    { label: "Custom Web Development", href: "/services/web-development" },
    { label: "E-commerce Development", href: "/services/ecommerce" },
    { label: "Web Applications", href: "/services/web-applications" },
    { label: "UI/UX Design", href: "/services/ui-ux-design" },
    { label: "SEO & Performance", href: "/services/seo-performance" },
    { label: "Website Maintenance", href: "/services/website-maintenance" },
  ],
} as const;

import type { Metadata } from "next";
import { CASE_STUDIES } from "@/data/case-studies";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CTASection } from "@/components/sections/cta-section";
import { WorkGalleryClient } from "@/components/portfolio/work-gallery-client";
import AccordionSlider from "@/components/blocks/accordion-slider";
import HorizontalRail from "@/components/blocks/horizontal-rail";
import HoverRevealList from "@/components/blocks/hover-reveal-list";
import SpotlightGrid from "@/components/blocks/spotlight-grid";
import ZoomParallax from "@/components/blocks/zoom-parallax";

export const metadata: Metadata = {
  title: "Selected Work & Demonstration Case Studies",
  description:
    "Explore our demonstration portfolio across websites, e-commerce, web applications, and digital brand experiences.",
};

export default function WorkPage() {
  return (
    <div className="bg-[#101110] pt-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs items={[{ label: "Work" }]} />

        <header className="max-w-4xl pb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#171917] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#999D97]">
            <span className="size-1.5 rounded-full bg-[#C5F36B]" />
            <span>Demonstration Portfolio Concepts</span>
          </div>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,5.2vw,4.8rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F5EF]">
            SELECTED WORK.{" "}
            <span className="text-[#C5F36B]">BUILT WITH INTENTION.</span>
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#999D97] sm:text-lg">
            Four demonstration studies showing how our art direction, motion systems, and frontend engineering adapt across commerce, hospitality, SaaS, and logistics.
          </p>
        </header>
      </div>

      {/* Category Filters + Staggered Editorial Grid */}
      <WorkGalleryClient />

      {/* Flick UI Accordion Slider */}
      <section className="border-t border-white/10 bg-[#121412] px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto mb-10 max-w-[1400px]">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C5F36B]">
            Interactive Showcase
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F5F5EF] sm:text-4xl">
            Expandable Case Strips
          </h2>
        </div>
        <AccordionSlider
          slides={CASE_STUDIES.map((c) => ({
            href: `/work/${c.slug}`,
            image: c.coverImage,
            text: c.subCategory,
            title: c.name,
          }))}
        />
      </section>

      {/* Flick UI Horizontal Rail */}
      <HorizontalRail
        heading="Featured Concept Rail"
        cards={CASE_STUDIES.map((c) => ({
          href: `/work/${c.slug}`,
          image: c.coverImage,
          tag: `${c.category} · ${c.year}`,
          text: c.overview,
          title: c.name,
        }))}
      />

      {/* Flick UI Hover Reveal List */}
      <section className="border-t border-white/10 bg-[#121412]">
        <HoverRevealList
          heading="Case Study Index"
          items={CASE_STUDIES.map((c) => ({
            href: `/work/${c.slug}`,
            image: c.coverImage,
            meta: `${c.category} · Demo`,
            title: c.name,
          }))}
        />
      </section>

      {/* Flick UI Spotlight Grid */}
      <SpotlightGrid
        heading="Detail Across Every Surface"
        subheading="Move your pointer across our concept plates."
        photos={[
          { src: "/images/project-makhan.webp", alt: "Makhan & Co." },
          { src: "/images/project-aurel.webp", alt: "AUREL" },
          { src: "/images/project-nexora.webp", alt: "NEXORA" },
          { src: "/images/project-velocity.webp", alt: "VELOCITY" },
          { src: "/images/service-web-design.webp", alt: "Web Design" },
          { src: "/images/service-ecommerce.webp", alt: "E-commerce" },
          { src: "/images/service-webapp.webp", alt: "Web Apps" },
          { src: "/images/about-sculpture.webp", alt: "Sculpture" },
        ]}
      />

      {/* Flick UI Zoom Parallax */}
      <ZoomParallax
        images={[
          { src: "/images/hero-abstract-3d.webp", alt: "Center 3D focus" },
          { src: "/images/project-makhan.webp", alt: "Makhan" },
          { src: "/images/project-aurel.webp", alt: "AUREL" },
          { src: "/images/project-nexora.webp", alt: "NEXORA" },
          { src: "/images/project-velocity.webp", alt: "VELOCITY" },
          { src: "/images/about-sculpture.webp", alt: "About sculpture" },
          { src: "/images/process-launch.webp", alt: "Launch network" },
        ]}
      />

      <CTASection
        title="INSPIRED BY ONE OF THESE"
        accent="CONCEPT STUDIES?"
        description="Tell us what kind of digital experience you want to create and we will map the architecture with you."
      />
    </div>
  );
}

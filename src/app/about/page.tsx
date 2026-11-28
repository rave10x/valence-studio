import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_PRINCIPLES } from "@/data/about";
import { SERVICES } from "@/data/services";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionReveal } from "@/components/animations/section-reveal";
import { CTASection } from "@/components/sections/cta-section";
import FloatingUiCluster from "@/components/blocks/floating-ui-cluster";
import SpotlightGrid from "@/components/blocks/spotlight-grid";
import MarqueeWall from "@/components/blocks/marquee-wall";
import ScrollCollage from "@/components/blocks/scroll-collage";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    "Valence is an independent creative digital studio combining architectural art direction with modern Next.js and motion engineering.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#101110] pt-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs items={[{ label: "About" }]} />

        {/* 1. About Hero */}
        <section className="grid items-center gap-10 pb-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5F36B]">
              VALENCE // INDEPENDENT STUDIO
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.7rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F5EF]">
              WE BELIEVE THE WEB SHOULD{" "}
              <span className="text-[#C5F36B]">BE BETTER.</span>
            </h1>
            <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#999D97] sm:text-lg">
              Most websites feel rushed, templated, or sluggish. Valence exists to build digital flagships that respect craft, motion restraint, and clean engineering in equal measure.
            </p>
          </div>

          <div className="studio-photo-frame relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/12 bg-[#171917]">
            <Image
              src="/images/about-workspace.webp"
              alt="Curved dark architectural studio gallery space with warm interior lighting"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover"
            />
          </div>
        </section>

        {/* 2. Agency Philosophy */}
        <SectionReveal className="grid gap-10 border-t border-white/10 py-20 lg:grid-cols-[0.9fr_1.1fr]">
          <h2 className="font-display text-3xl font-bold leading-tight text-[#F5F5EF] sm:text-4xl">
            CRAFTED AS ONE{" "}
            <span className="text-[#C5F36B]">COHESIVE SYSTEM.</span>
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-[#999D97] sm:text-lg">
            <p>
              We work directly with founders, product leaders, and brand teams who care about how their digital presence feels in a visitor&apos;s hands. Instead of bloated multi-layer handoffs, design and engineering happen side by side.
            </p>
            <p>
              Every typography scale, scroll trigger, interactive control, and API boundary is intentionally authored so the finished site stays fast and maintainable long after launch.
            </p>
          </div>
        </SectionReveal>
      </div>

      {/* 3. Creative & Technical Approach (Flick UI FloatingUiCluster) */}
      <FloatingUiCluster
        images={["/images/about-sculpture.webp", "/images/hero-abstract-3d.webp"]}
      />

      {/* 4. Working Principles & 5. What Makes Us Different */}
      <section className="border-t border-white/10 bg-[#101110] py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#F5F5EF] sm:text-4xl">
              WORKING <span className="text-[#C5F36B]">PRINCIPLES.</span>
            </h2>
            <p className="mt-3 text-base text-[#999D97]">
              Four engineering and creative standards behind every build.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {ABOUT_PRINCIPLES.map((p) => (
              <article
                key={p.number}
                className="rounded-3xl border border-white/10 bg-[#151715] p-7 sm:p-8"
              >
                <span className="font-mono text-xs text-[#C5F36B]">{p.number}</span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5EF]">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#999D97] sm:text-base">
                  {p.body}
                </p>
              </article>
            ))}
          </div>

          {/* Capabilities Strip */}
          <div className="mt-16 border-t border-white/10 pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-[#F5F5EF] sm:text-3xl">
                CORE CAPABILITIES
              </h2>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#C5F36B]"
              >
                <span>Explore all services</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((s) => (
                <div
                  key={s.id}
                  className="rounded-2xl border border-white/10 bg-[#151715] px-4 py-3.5"
                >
                  <span className="font-mono text-[10px] text-[#C5F36B]">{s.number}</span>
                  <p className="mt-1 font-display text-base font-semibold text-[#F5F5EF]">
                    {s.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Scroll Collage (Flick UI + anime.js) */}
      <ScrollCollage
        heading="Built with precision across disciplines"
        photos={[
          { src: "/images/hero-abstract-3d.webp", alt: "Studio 3D composition" },
          { src: "/images/about-sculpture.webp", alt: "Architectural sculpture" },
          { src: "/images/process-design.webp", alt: "Design studio" },
          { src: "/images/process-develop.webp", alt: "Engineering setup" },
          { src: "/images/service-seo-perf.webp", alt: "Web performance telemetry" },
          { src: "/images/process-launch.webp", alt: "Global network" },
        ]}
      />

      {/* 7. Spotlight Grid & Marquee Wall */}
      <SpotlightGrid
        heading="Visual & Technical Discipline"
        subheading="Explore our architectural and interface study plates."
        photos={[
          { src: "/images/about-sculpture.webp" },
          { src: "/images/about-workspace.webp" },
          { src: "/images/service-web-design.webp" },
          { src: "/images/service-webapp.webp" },
          { src: "/images/process-discover.webp" },
          { src: "/images/process-design.webp" },
          { src: "/images/process-develop.webp" },
          { src: "/images/process-launch.webp" },
        ]}
      />

      <MarqueeWall
        eyebrow="Studio Stack"
        heading="Crafted across modern web surfaces"
        photos={[
          { title: "Architecture", src: "/images/about-workspace.webp" },
          { title: "3D Motion", src: "/images/hero-abstract-3d.webp" },
          { title: "Commerce", src: "/images/project-makhan.webp" },
          { title: "SaaS UI", src: "/images/project-nexora.webp" },
          { title: "Logistics", src: "/images/project-velocity.webp" },
          { title: "Design Systems", src: "/images/service-web-design.webp" },
        ]}
      />

      {/* 8. Process Bridge & 9. CTA */}
      <CTASection
        title="WANT TO SEE HOW WE"
        accent="SHIP IN 7 STEPS?"
        description="Explore our full discovery-to-support execution timeline or start a conversation about your next launch."
        secondaryLabel="View Our Process"
        secondaryHref="/process"
      />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICE_DETAILS } from "@/data/services-detail";
import { FAQ_ITEMS } from "@/data/faq";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CTASection } from "@/components/sections/cta-section";
import { GlareHover } from "@/components/ui/glare-hover";
import { FoldAccordion } from "@/components/ui/fold-accordion";
import ScrambleHero from "@/components/blocks/scramble-hero";
import HoverRevealList from "@/components/blocks/hover-reveal-list";
import DeviceSwitcher from "@/components/blocks/device-switcher";
import BrowserMockup from "@/components/blocks/browser-mockup";
import MarqueeWall from "@/components/blocks/marquee-wall";

export const metadata: Metadata = {
  title: "Services & Digital Engineering Capabilities",
  description:
    "From high-converting websites to powerful digital products, Valence designs and engineers bespoke Next.js, GSAP, e-commerce, and web application experiences.",
};

const TECH_STACK = [
  "Next.js 16 App Router",
  "React 19",
  "TypeScript",
  "Tailwind CSS v4",
  "GSAP + ScrollTrigger",
  "Motion for React",
  "Three.js & React Three Fiber",
  "Lenis Smooth Scroll",
  "React Hook Form + Zod",
  "Edge SSR & Caching",
];

export default function ServicesPage() {
  return (
    <div className="bg-[#101110] pt-24">
      <div className="mx-auto max-w-[1400px] px-4 pt-6 sm:px-6 lg:px-10">
        <Breadcrumbs items={[{ label: "Services" }]} />
      </div>

      {/* 1. Animated service hero */}
      <ScrambleHero
        eyebrow="VALENCE // SERVICES"
        headlineTop="WE TURN"
        words={["COMPLEX", "AMBITIOUS", "TECHNICAL"]}
        headlineBottom="IDEAS INTO DIGITAL EXPERIENCES."
        subtitle="From high-converting websites to powerful digital products, we design and engineer experiences that help businesses move forward."
        images={[
          "/images/service-web-design.webp",
          "/images/service-webapp.webp",
          "/images/service-seo-perf.webp",
        ]}
      />

      {/* 2. Services introduction */}
      <section className="border-t border-white/10 bg-[#121412] py-20">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F5F5EF]">
            EVERY DISCIPLINE ALIGNED UNDER{" "}
            <span className="text-[#C5F36B]">ONE ROOF.</span>
          </h2>
          <p className="text-base leading-relaxed text-[#999D97] sm:text-lg">
            Rather than splitting design and development across disconnected contractors, our studio pairs visual direction directly with production engineering. Every layout decision accounts for motion budget, semantic accessibility, and real-world speed.
          </p>
        </div>
      </section>

      {/* 3. Interactive service list (Flick UI HoverRevealList) */}
      <section className="border-t border-white/10 bg-[#101110]">
        <HoverRevealList
          heading="Explore Capabilities"
          items={SERVICE_DETAILS.map((s) => ({
            href: `/services/${s.slug}`,
            image: s.image,
            meta: `${s.number} · ${s.eyebrow}`,
            title: s.name,
          }))}
        />
      </section>

      {/* 4. Service capability grid */}
      <section className="border-t border-white/10 bg-[#121412] py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="mb-12 max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,3.8vw,3.3rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#F5F5EF]">
              DETAILED SERVICE{" "}
              <span className="text-[#C5F36B]">SPECIFICATIONS.</span>
            </h2>
            <p className="mt-3 text-base text-[#999D97]">
              Select any capability below to inspect deliverables, interactive demonstrations, and process steps.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_DETAILS.map((service) => (
              <GlareHover
                key={service.slug}
                color="rgba(197, 243, 107, 0.14)"
                className="rounded-3xl"
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#171917] p-7 transition-colors hover:border-[#C5F36B]/50"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#C5F36B]">
                        {service.number}
                      </span>
                      <span className="grid size-9 place-items-center rounded-full border border-white/12 text-[#F5F5EF] transition-all group-hover:border-[#C5F36B] group-hover:bg-[#C5F36B] group-hover:text-[#101110]">
                        <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-[#F5F5EF] group-hover:text-[#C5F36B]">
                      {service.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#999D97]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {service.tools.slice(0, 3).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-white/10 bg-[#101110] px-2.5 py-1 font-mono text-[10px] text-[#999D97]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </Link>
              </GlareHover>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Browser and Device Mockups */}
      <section className="border-t border-white/10 bg-[#101110] py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C5F36B]">
              Interactive Engineering
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.3rem)] font-bold tracking-[-0.03em] text-[#F5F5EF]">
              Click through the architecture
            </h2>
          </div>
          <BrowserMockup
            images={[
              "/images/service-web-design.webp",
              "/images/project-makhan.webp",
              "/images/project-nexora.webp",
            ]}
          />
        </div>
      </section>

      <DeviceSwitcher
        images={[
          "/images/project-makhan.webp",
          "/images/project-aurel.webp",
          "/images/project-nexora.webp",
          "/images/project-velocity.webp",
          "/images/service-web-design.webp",
          "/images/service-ecommerce.webp",
        ]}
      />

      {/* 6. Our Development Approach & 7. Technology Stack */}
      <section className="border-t border-white/10 bg-[#101110] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#F5F5EF] sm:text-4xl">
              OUR DEVELOPMENT{" "}
              <span className="text-[#C5F36B]">APPROACH.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#999D97]">
              We ship weekly milestones on live staging previews so stakeholders verify motion, copy, and mobile responsiveness continuously instead of waiting until launch week.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Server Components by default with isolated client motion islands",
                "Zero layout shift image containers and WebP/AVIF asset budgets",
                "Strict WCAG AA contrast and keyboard focus support",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-[#F5F5EF]/90">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#C5F36B]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#151715] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C5F36B]">
              Core Technology Stack
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/12 bg-[#101110] px-4 py-2 font-mono text-xs text-[#F5F5EF]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Visual Showcase Wall (Flick UI MarqueeWall) */}
      <MarqueeWall
        eyebrow="Studio Gallery"
        heading="Systems, Interfaces & 3D Direction"
        photos={[
          { title: "Web Design", src: "/images/service-web-design.webp" },
          { title: "E-commerce", src: "/images/service-ecommerce.webp" },
          { title: "Web Apps", src: "/images/service-webapp.webp" },
          { title: "Performance", src: "/images/service-seo-perf.webp" },
          { title: "Maintenance", src: "/images/service-maintenance.webp" },
          { title: "Engineering", src: "/images/process-develop.webp" },
        ]}
      />

      {/* 9. FAQ */}
      <section className="border-t border-white/10 bg-[#101110] py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#F5F5EF] sm:text-4xl">
              SERVICE <span className="text-[#C5F36B]">FAQ.</span>
            </h2>
            <p className="mt-3 text-sm text-[#999D97]">
              Answers on engagement flow, ownership, timelines, and support.
            </p>
          </div>
          <FoldAccordion
            className="max-w-none"
            defaultOpen={FAQ_ITEMS[0]?.id}
            items={FAQ_ITEMS}
          />
        </div>
      </section>

      {/* 10. CTA */}
      <CTASection />
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/case-studies";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionReveal } from "@/components/animations/section-reveal";
import { CTASection } from "@/components/sections/cta-section";
import DeviceSwitcher from "@/components/blocks/device-switcher";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};
  return {
    title: `${cs.name} — Demo Case Study`,
    description: cs.overview,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) notFound();

  const nextProject = getCaseStudyBySlug(project.nextSlug) ?? CASE_STUDIES[0];

  return (
    <div className="bg-[#101110] pt-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs
          items={[
            { label: "Work", href: "/work" },
            { label: project.name },
          ]}
        />

        {/* Hero Header */}
        <header className="pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#C5F36B]/40 bg-[#C5F36B]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C5F36B]">
              Demo Case Concept
            </span>
            <span className="font-mono text-xs text-[#999D97]">
              {project.subCategory} · {project.year}
            </span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.8rem,6vw,5.4rem)] font-bold leading-[0.96] tracking-[-0.035em] text-[#F5F5EF]">
            {project.name}
          </h1>
          <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-[#999D97] sm:text-xl">
            {project.overview}
          </p>
        </header>

        {/* Cover Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#171917]">
          <Image
            src={project.coverImage}
            alt={project.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1320px"
            className="object-cover"
          />
        </div>

        {/* Metrics Strip */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-white/10 bg-[#151715] p-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#999D97]">
                {m.label}
              </p>
              <p className="mt-1.5 font-display text-2xl font-bold text-[#F5F5EF]">
                {m.value}
              </p>
            </div>
          ))}
        </div>

        {/* Challenge / Strategy / Design / Development */}
        <SectionReveal className="mt-16 grid gap-6 border-t border-white/10 pt-16 md:grid-cols-2">
          <article className="rounded-3xl border border-white/10 bg-[#151715] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
              01 · The Challenge
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#F5F5EF]/90">
              {project.challenge}
            </p>
          </article>

          <article className="rounded-3xl border border-white/10 bg-[#151715] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
              02 · The Strategy
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#F5F5EF]/90">
              {project.strategy}
            </p>
          </article>

          <article className="rounded-3xl border border-white/10 bg-[#151715] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
              03 · Design Direction
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#F5F5EF]/90">
              {project.designDirection}
            </p>
          </article>

          <article className="rounded-3xl border border-white/10 bg-[#151715] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
              04 · Development Process
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#F5F5EF]/90">
              {project.developmentProcess}
            </p>
          </article>
        </SectionReveal>

        {/* Visual Gallery */}
        <SectionReveal className="mt-16 border-t border-white/10 pt-16">
          <h2 className="font-display text-3xl font-bold text-[#F5F5EF]">
            VISUAL <span className="text-[#C5F36B]">PLATES.</span>
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {project.galleryImages.map((img, i) => (
              <div
                key={img}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#171917]"
              >
                <Image
                  src={img}
                  alt={`${project.name} plate ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 32vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </SectionReveal>

        {/* Tech Stack & Outcome */}
        <SectionReveal className="mt-16 grid gap-8 border-t border-white/10 py-16 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-[#151715] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
              Technology Stack
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/12 bg-[#101110] px-4 py-2 font-mono text-xs text-[#F5F5EF]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#C5F36B]/30 bg-[#171917] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
              Concept Outcome
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#F5F5EF]/90">
              {project.outcome}
            </p>
          </div>
        </SectionReveal>
      </div>

      {/* Responsive Mockups */}
      <DeviceSwitcher
        eyebrow="Responsive Breakpoints"
        heading={`${project.name} across devices`}
        images={project.galleryImages}
      />

      {/* Next Project Navigation */}
      <section className="border-t border-white/10 bg-[#101110] py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <Link
            href={`/work/${nextProject.slug}`}
            className="group flex flex-col justify-between gap-6 rounded-3xl border border-white/12 bg-[#151715] p-8 transition-colors hover:border-[#C5F36B]/55 sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#999D97]">
                Next Case Concept
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F5F5EF] group-hover:text-[#C5F36B] sm:text-4xl">
                {nextProject.name}
              </h2>
              <p className="mt-1 text-sm text-[#999D97]">
                {nextProject.subCategory}
              </p>
            </div>
            <span className="inline-flex h-12 items-center gap-2 rounded-full bg-[#C5F36B] px-6 text-sm font-semibold text-[#101110]">
              <span>Explore Next</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      <CTASection />
    </div>
  );
}

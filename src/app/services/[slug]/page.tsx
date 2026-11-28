import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getServiceBySlug, SERVICE_DETAILS } from "@/data/services-detail";
import { PROJECTS } from "@/data/projects";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CTASection } from "@/components/sections/cta-section";
import { FoldAccordion } from "@/components/ui/fold-accordion";
import { ServiceInteractiveDemo } from "@/components/services/service-interactive-demo";

export function generateStaticParams() {
  return SERVICE_DETAILS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProjects = PROJECTS.filter((p) =>
    service.relatedProjectSlugs.includes(p.id.replace("-co", ""))
  );

  return (
    <div className="bg-[#101110] pt-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs
          items={[
            { label: "Services", href: "/services" },
            { label: service.name },
          ]}
        />

        {/* 1. Unique Service Hero */}
        <section className="grid items-center gap-10 pb-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C5F36B]">
              {service.number} · {service.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.3rem,4.5vw,4.3rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#F5F5EF]">
              {service.headline}
            </h1>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#999D97] sm:text-lg">
              {service.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#C5F36B] px-7 text-sm font-semibold text-[#101110] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#F5F5EF] active:scale-[0.97]"
              >
                <span>Discuss {service.name}</span>
                <ArrowUpRight className="size-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex h-12 items-center rounded-full border border-white/15 bg-[#171917] px-6 text-sm font-medium text-[#F5F5EF] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#C5F36B] active:scale-[0.97]"
              >
                Estimate Scope
              </Link>
            </div>
          </div>

          <div className="studio-photo-frame relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/12 bg-[#171917]">
            <Image
              src={service.image}
              alt={service.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover"
            />
          </div>
        </section>

        {/* 2. Description & 3. Problem / Solution */}
        <section className="border-t border-white/10 py-20">
          <div className="grid gap-10 lg:grid-cols-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
                Overview
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#F5F5EF]/90">
                {service.description}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#151715] p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#999D97]">
                The Problem
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#F5F5EF]">
                {service.problemTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#999D97]">
                {service.problemBody}
              </p>
            </div>

            <div className="rounded-3xl border border-[#C5F36B]/30 bg-[#171917] p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C5F36B]">
                Our Solution
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#F5F5EF]">
                {service.solutionTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F5F5EF]/85">
                {service.solutionBody}
              </p>
            </div>
          </div>
        </section>

        {/* 4. Key Capabilities */}
        <section className="border-t border-white/10 py-20">
          <h2 className="font-display text-3xl font-bold text-[#F5F5EF] sm:text-4xl">
            KEY <span className="text-[#C5F36B]">CAPABILITIES.</span>
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.capabilities.map((cap) => (
              <article
                key={cap.title}
                className="rounded-2xl border border-white/10 bg-[#151715] p-6"
              >
                <CheckCircle2 className="size-5 text-[#C5F36B]" />
                <h3 className="mt-4 font-display text-lg font-bold text-[#F5F5EF]">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#999D97]">
                  {cap.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Interactive Visual Demonstration & 6. Tech Tools */}
        <section className="border-t border-white/10 py-20">
          <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="mb-6 font-display text-3xl font-bold text-[#F5F5EF]">
                INTERACTIVE <span className="text-[#C5F36B]">DEMO.</span>
              </h2>
              <ServiceInteractiveDemo mode={service.demoMode} />
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#151715] p-7">
              <h2 className="font-display text-2xl font-bold text-[#F5F5EF]">
                Technology &amp; Tools
              </h2>
              <p className="mt-2 text-sm text-[#999D97]">
                Production technologies applied in our {service.name.toLowerCase()} builds.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {service.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/12 bg-[#101110] px-4 py-2 font-mono text-xs text-[#C5F36B]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Development Process */}
        <section className="border-t border-white/10 py-20">
          <h2 className="font-display text-3xl font-bold text-[#F5F5EF] sm:text-4xl">
            EXECUTION <span className="text-[#C5F36B]">WORKFLOW.</span>
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.workflow.map((w) => (
              <div
                key={w.step}
                className="rounded-2xl border border-white/10 bg-[#151715] p-6"
              >
                <span className="font-mono text-xs text-[#C5F36B]">{w.step}</span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#F5F5EF]">
                  {w.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#999D97]">
                  {w.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="border-t border-white/10 py-20">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="font-display text-3xl font-bold text-[#F5F5EF]">
                RELATED <span className="text-[#C5F36B]">CONCEPTS.</span>
              </h2>
              <Link href="/work" className="font-mono text-xs text-[#C5F36B]">
                View all work →
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {relatedProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/work/${project.slug.replace("-co", "")}`}
                  className="group overflow-hidden rounded-3xl border border-white/10 bg-[#151715] transition-colors hover:border-[#C5F36B]/45"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between p-6">
                    <div>
                      <p className="font-mono text-xs text-[#C5F36B]">
                        {project.category}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5EF]">
                        {project.name}
                      </h3>
                    </div>
                    <ArrowUpRight className="size-5 text-[#C5F36B]" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 9. Relevant FAQ */}
        <section className="border-t border-white/10 py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#F5F5EF]">
                SERVICE <span className="text-[#C5F36B]">QUESTIONS.</span>
              </h2>
            </div>
            <FoldAccordion
              className="max-w-none"
              defaultOpen={service.faq[0]?.id}
              items={service.faq}
            />
          </div>
        </section>
      </div>

      {/* 10. Contact CTA */}
      <CTASection
        title={`READY TO START ${service.name.toUpperCase()}?`}
        accent="LET'S SCOPE IT."
      />
    </div>
  );
}

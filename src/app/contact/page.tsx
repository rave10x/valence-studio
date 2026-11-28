import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { MultiStepContactForm } from "@/components/forms/multi-step-contact-form";

export const metadata: Metadata = {
  title: "Contact & Start a Project",
  description:
    "Tell us about your business, goals, budget, and timeline through our 5-step project enquiry.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ tier?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="bg-[#101110] pt-28 pb-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs items={[{ label: "Contact" }]} />

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5F36B]">
              New Project Enquiry
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F5EF]">
              LET&apos;S BUILD SOMETHING{" "}
              <span className="text-[#C5F36B]">MEANINGFUL.</span>
            </h1>
            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-[#999D97] sm:text-lg">
              Walk through five brief steps so we arrive at our kickoff call prepared with technical recommendations and accurate timelines.
            </p>

            <div className="mt-10 space-y-6 border-t border-white/10 pt-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#999D97]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-1.5 inline-block font-display text-xl font-semibold text-[#F5F5EF] transition-colors hover:text-[#C5F36B]"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#999D97]">
                  Social Channels
                </p>
                <div className="mt-2.5 flex flex-wrap gap-3">
                  {SITE_CONFIG.socials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/12 bg-[#151715] px-4 py-1.5 text-xs font-medium text-[#F5F5EF] transition-colors hover:border-[#C5F36B] hover:text-[#C5F36B]"
                    >
                      {soc.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <MultiStepContactForm initialBudget={params.tier} />
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JournalIndexClient } from "@/components/sections/journal-index-client";
import { CTASection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Journal & Engineering Insights",
  description:
    "Notes and architectural essays on Next.js performance, GSAP motion choreography, design tokens, and browser quality control.",
};

export default function JournalPage() {
  return (
    <div className="bg-[#101110] pt-28">
      <div className="mx-auto max-w-[1400px] px-4 pb-20 sm:px-6 lg:px-10">
        <Breadcrumbs items={[{ label: "Journal" }]} />

        <header className="max-w-4xl pb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5F36B]">
            Editorial &amp; Engineering Notes
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,5.2vw,4.8rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F5EF]">
            THOUGHTS ON DESIGN,{" "}
            <span className="text-[#C5F36B]">TECHNOLOGY AND THE WEB.</span>
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#999D97] sm:text-lg">
            Field notes from building expressive, high-speed web products with Next.js, TypeScript, GSAP, and Three.js.
          </p>
        </header>

        <JournalIndexClient />
      </div>

      <CTASection />
    </div>
  );
}

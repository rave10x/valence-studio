import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { FullProcessTimeline } from "@/components/sections/full-process-timeline";
import { CTASection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Our Process — From Discovery to Support",
  description:
    "Our 7-stage creative and technical delivery workflow covering Discovery, Strategy, Design, Development, Testing, Launch, and Support.",
};

export default function ProcessPage() {
  return (
    <div className="bg-[#101110] pt-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs items={[{ label: "Process" }]} />

        <header className="max-w-4xl pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5F36B]">
            7-Stage Execution
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,5.2vw,4.8rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F5EF]">
            THOUGHTFUL PROCESS.{" "}
            <span className="text-[#C5F36B]">EXCEPTIONAL EXECUTION.</span>
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#999D97] sm:text-lg">
            Scroll through every phase from initial alignment to ongoing support. Each stage produces tangible artifacts and live staging checkpoints.
          </p>
        </header>
      </div>

      <FullProcessTimeline />

      <CTASection
        title="READY FOR PHASE 01"
        accent="DISCOVERY?"
        description="Book an initial scope alignment and leave with a clear timeline and technical blueprint."
      />
    </div>
  );
}

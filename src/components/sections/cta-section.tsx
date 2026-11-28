import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ClickSpark } from "@/components/ui/click-spark";
import { DirectionalButton } from "@/components/ui/directional-button";
import { StarBorder } from "@/components/ui/star-border";

interface CTASectionProps {
  title?: string;
  accent?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTASection({
  title = "HAVE A PROJECT IN MIND?",
  accent = "LET'S BUILD IT RIGHT.",
  description = "Share your scope, timeline, or existing site. Our senior design and engineering team responds within one business day.",
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
  secondaryLabel = "Explore Pricing",
  secondaryHref = "/pricing",
}: CTASectionProps) {
  return (
    <section className="relative border-t border-white/10 bg-[#121412] py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#101110] p-8 sm:p-12 lg:p-16">
          <div aria-hidden="true" className="studio-grid-bg pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#F5F5EF]">
                {title} <span className="text-[#C5F36B]">{accent}</span>
              </h2>
              <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#999D97]">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <ClickSpark>
                <Link href={primaryHref}>
                  <DirectionalButton variant="primary">
                    <span>{primaryLabel}</span>
                    <ArrowUpRight className="size-4" />
                  </DirectionalButton>
                </Link>
              </ClickSpark>

              <Link href={secondaryHref}>
                <StarBorder>{secondaryLabel}</StarBorder>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

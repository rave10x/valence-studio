import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description:
    "Website design, custom Next.js engineering, e-commerce, web applications, UI/UX, optimization, SEO, and ongoing maintenance.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#101110] pt-32 pb-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5F36B]">
            Capabilities
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1] tracking-[-0.035em] text-[#F5F5EF]">
            FULL-SPECTRUM WEB{" "}
            <span className="text-[#C5F36B]">CRAFT &amp; ENGINEERING.</span>
          </h1>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#999D97] sm:text-lg">
            Eight specialized disciplines structured to take products from initial concept through high-speed production launch.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#151715] p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.18em] text-[#C5F36B]">
                    {service.number}
                  </span>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#999D97] transition-colors hover:text-[#C5F36B]"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold text-[#F5F5EF] sm:text-3xl">
                  {service.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#999D97] sm:text-base">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {service.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/12 bg-[#101110] px-3 py-1 font-mono text-[11px] text-[#F5F5EF]/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

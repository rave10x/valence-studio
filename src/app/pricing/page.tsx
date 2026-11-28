import type { Metadata } from "next";
import { Check } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PricingSection } from "@/components/sections/pricing-section";
import { PricingCalculator } from "@/components/sections/pricing-calculator";
import { FoldAccordion } from "@/components/ui/fold-accordion";
import { CTASection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Pricing & Scope Estimator",
  description:
    "Explore configurable project tiers (STARTER, GROWTH, CUSTOM), interactive scope estimator, maintenance options, and FAQ.",
};

const COMPARISON_ROWS = [
  { feature: "Custom Editorial Design", starter: "1–3 Pages", growth: "Up to 10 Pages", custom: "Unlimited / App" },
  { feature: "GSAP & Motion Choreography", starter: "Core Reveals", growth: "ScrollTrigger Timelines", custom: "Custom + WebGL 3D" },
  { feature: "CMS / Storefront Integration", starter: "Optional Add-on", growth: "Included", custom: "Custom APIs & DB" },
  { feature: "Technical SEO & Sitemap", starter: "Included", growth: "Full Schema Setup", custom: "Enterprise Architecture" },
  { feature: "Post-Launch Support", starter: "14 Days", growth: "30 Days", custom: "Dedicated SLA" },
];

export default function PricingPage() {
  return (
    <div className="bg-[#101110] pt-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs items={[{ label: "Pricing" }]} />

        <header className="max-w-4xl pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5F36B]">
            Transparent Scope Estimates
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,5.2vw,4.8rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F5EF]">
            GOOD WORK STARTS WITH{" "}
            <span className="text-[#C5F36B]">THE RIGHT PLAN.</span>
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#999D97] sm:text-lg">
            Compare our three configurable engagement models or configure a live project estimate below. Every figure is an editable baseline tailored to real project scope.
          </p>
        </header>
      </div>

      {/* Interactive Pricing Tiers (Reuses Flick UI PeelCard + ElasticTabs + Odometer) */}
      <PricingSection />

      {/* Interactive Pricing Calculator */}
      <section className="border-t border-white/10 bg-[#101110] py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <PricingCalculator />
        </div>
      </section>

      {/* Feature Comparison Matrix & Monthly Maintenance */}
      <section className="border-t border-white/10 bg-[#121412] py-20 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <h2 className="font-display text-3xl font-bold text-[#F5F5EF] sm:text-4xl">
            TIER <span className="text-[#C5F36B]">COMPARISON.</span>
          </h2>

          <div className="mt-8 overflow-x-auto rounded-3xl border border-white/10 bg-[#101110]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-white/10 font-mono text-xs uppercase tracking-[0.14em] text-[#999D97]">
                <tr>
                  <th className="px-6 py-4">Capability</th>
                  <th className="px-6 py-4">STARTER</th>
                  <th className="px-6 py-4 text-[#C5F36B]">GROWTH</th>
                  <th className="px-6 py-4">CUSTOM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="text-[#F5F5EF]/90">
                    <td className="px-6 py-4 font-medium">{row.feature}</td>
                    <td className="px-6 py-4 text-[#999D97]">{row.starter}</td>
                    <td className="px-6 py-4 font-medium text-[#C5F36B]">{row.growth}</td>
                    <td className="px-6 py-4 text-[#999D97]">{row.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#151715] p-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
                Monthly Care Plan · $450/mo est.
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F5EF]">
                Essential Maintenance
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#999D97]">
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-[#C5F36B]" /> Security &amp; Next.js dependency upgrades
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-[#C5F36B]" /> Uptime monitoring &amp; Core Web Vitals checks
                </li>
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#151715] p-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
                Growth Partner · $1,600/mo est.
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F5EF]">
                Ongoing Design &amp; Feature Sprints
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#999D97]">
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-[#C5F36B]" /> Everything in Essential Maintenance
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-[#C5F36B]" /> New campaign pages, CMS expansions &amp; motion tuning
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-white/10 bg-[#101110] py-20">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#F5F5EF]">
              PRICING <span className="text-[#C5F36B]">QUESTIONS.</span>
            </h2>
          </div>
          <FoldAccordion className="max-w-none" defaultOpen={FAQ_ITEMS[0]?.id} items={FAQ_ITEMS} />
        </div>
      </section>

      <CTASection />
    </div>
  );
}

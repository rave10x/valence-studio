"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Check } from "lucide-react";
import { PRICING_CONFIG } from "@/config/pricing";
import type { PricingTier } from "@/types";
import { ElasticTabs } from "@/components/ui/elastic-tabs";
import { Odometer } from "@/components/ui/odometer";
import { PeelCard } from "@/components/ui/peel-card";
import { DirectionalButton } from "@/components/ui/directional-button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<"project" | "retainer">("project");
  const [selectedTier, setSelectedTier] = useState<string>("growth");

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        ".pricing-tier-item",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".pricing-grid",
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const handleChoosePlan = (tier: PricingTier) => {
    setSelectedTier(tier.id);
    window.dispatchEvent(
      new CustomEvent("valence:select-tier", {
        detail: {
          budget: `${tier.name} (${mode === "project" ? "Fixed Project" : "Monthly Partner"})`,
        },
      })
    );
    const contact = document.getElementById("contact");
    if (contact) contact.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const renderTierBody = (tier: PricingTier) => {
    const priceValue = mode === "project" ? tier.projectEstimate : tier.monthlyRetainer;
    const isSelected = selectedTier === tier.id;

    return (
      <div className="flex h-full flex-col justify-between gap-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#C5F36B]">
              {tier.name}
            </span>
            <span className="rounded-full border border-white/12 bg-[#101110] px-2.5 py-1 font-mono text-[10px] text-[#999D97]">
              {tier.timeline}
            </span>
          </div>

          <p className="mt-3 text-sm font-medium text-[#F5F5EF]">{tier.tagline}</p>

          <div className="mt-5 flex items-baseline gap-2">
            {tier.customPricingLabel && mode === "project" ? (
              <span className="font-display text-4xl font-bold tracking-tight text-[#F5F5EF]">
                {tier.customPricingLabel}
              </span>
            ) : (
              <>
                <Odometer
                  value={priceValue}
                  format={{
                    style: "currency",
                    currency: PRICING_CONFIG.currency,
                    maximumFractionDigits: 0,
                  }}
                  className="font-display text-4xl font-bold tracking-tight text-[#F5F5EF] sm:text-5xl"
                />
                <span className="font-mono text-xs text-[#999D97]">
                  {mode === "project" ? "est. base" : "/ month"}
                </span>
              </>
            )}
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#999D97]">
            {tier.description}
          </p>

          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#999D97]">
              Included Scope
            </p>
            <ul className="mt-3 space-y-2.5">
              {tier.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-[#F5F5EF]/90">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#C5F36B]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#999D97]">
              Deliverables
            </p>
            <ul className="mt-2.5 space-y-1.5">
              {tier.deliverables.map((del) => (
                <li key={del} className="font-mono text-xs text-[#999D97]">
                  + {del}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <DirectionalButton
          variant={tier.featured || isSelected ? "primary" : "outline"}
          onClick={() => handleChoosePlan(tier)}
          className="w-full"
        >
          <span>{tier.ctaLabel}</span>
          <ArrowUpRight className="size-4" />
        </DirectionalButton>
      </div>
    );
  };

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#121412] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5F36B]">
              [05] Transparent Investment
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.9rem)] font-bold leading-[1.0] tracking-[-0.035em] text-[#F5F5EF]">
              AN INVESTMENT IN YOUR{" "}
              <span className="text-[#C5F36B]">DIGITAL FUTURE.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#999D97] sm:text-base">
              {PRICING_CONFIG.note}
            </p>
          </div>

          <ElasticTabs
            defaultValue="project"
            onValueChange={(v) => setMode(v as "project" | "retainer")}
            tabs={PRICING_CONFIG.billingModes.map((m) => ({
              label: m.label,
              value: m.value,
            }))}
          />
        </div>

        <div className="pricing-grid mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_CONFIG.tiers.map((tier) => {
            const isSelected = selectedTier === tier.id;
            if (tier.featured) {
              return (
                <div key={tier.id} className="pricing-tier-item h-full">
                  <PeelCard
                    className="h-full min-h-[580px] max-w-none"
                    size={96}
                    reveal={
                      <div className="text-right font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#101110]">
                        <p>Studio</p>
                        <p>Recommended</p>
                      </div>
                    }
                  >
                    {renderTierBody(tier)}
                  </PeelCard>
                </div>
              );
            }

            return (
              <article
                key={tier.id}
                className={`pricing-tier-item studio-panel flex min-h-[580px] flex-col rounded-2xl border p-6 transition-colors duration-300 ${
                  isSelected
                    ? "border-[#C5F36B]/55"
                    : "border-white/10 hover:border-white/25"
                }`}
              >
                {renderTierBody(tier)}
              </article>
            );
          })}
        </div>

        <div className="studio-panel mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-semibold text-[#F5F5EF]">
              Need a bespoke architecture or phased roadmap?
            </p>
            <p className="mt-1 text-sm text-[#999D97]">
              Request a custom project enquiry tailored to your timeline and technical stack.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              handleChoosePlan({
                ...PRICING_CONFIG.tiers[2],
                name: "CUSTOM ENQUIRY",
              })
            }
            className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[#C5F36B]/45 px-5 text-sm font-semibold text-[#C5F36B] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#C5F36B] hover:text-[#101110] active:scale-[0.97] whitespace-nowrap"
          >
            <span>Custom Project Enquiry</span>
            <ArrowUpRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

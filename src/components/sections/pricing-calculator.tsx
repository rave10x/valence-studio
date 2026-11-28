"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { PRICING_CONFIG } from "@/config/pricing";
import { Odometer } from "@/components/ui/odometer";
import { RubberSlider } from "@/components/ui/rubber-slider";

const SITE_TYPES = [
  { id: "landing", label: "Flagship Landing Page", base: 3200 },
  { id: "marketing", label: "Custom Marketing Site", base: 7200 },
  { id: "ecommerce", label: "E-commerce Storefront", base: 9800 },
  { id: "webapp", label: "Web Application / SaaS", base: 14500 },
] as const;

const ADDONS = [
  { id: "motion-3d", label: "Bespoke 3D / Three.js Hero", price: 2400 },
  { id: "cms", label: "Headless CMS Integration", price: 1800 },
  { id: "seo-audit", label: "Technical SEO & Schema Setup", price: 1100 },
  { id: "forms-api", label: "Custom API & Multi-Step Workflows", price: 2100 },
] as const;

const MAINTENANCE_PLANS = [
  { id: "none", label: "None (Launch Handoff Only)", monthly: 0 },
  { id: "care", label: "Essential Care ($450/mo est.)", monthly: 450 },
  { id: "partner", label: "Growth Partner ($1,600/mo est.)", monthly: 1600 },
] as const;

export function PricingCalculator() {
  const [siteType, setSiteType] = useState<(typeof SITE_TYPES)[number]["id"]>("marketing");
  const [pages, setPages] = useState(6);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["cms"]);
  const [maintenance, setMaintenance] = useState<(typeof MAINTENANCE_PLANS)[number]["id"]>("care");

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const typeCost = SITE_TYPES.find((t) => t.id === siteType)?.base ?? 0;
    const extraPages = Math.max(0, pages - 3) * 550;
    const addonCost = selectedAddons.reduce((sum, id) => {
      const found = ADDONS.find((a) => a.id === id);
      return sum + (found?.price ?? 0);
    }, 0);
    return typeCost + extraPages + addonCost;
  }, [siteType, pages, selectedAddons]);

  const monthlyCost =
    MAINTENANCE_PLANS.find((m) => m.id === maintenance)?.monthly ?? 0;

  return (
    <div className="rounded-3xl border border-white/12 bg-[#141614] p-6 sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C5F36B]">
            Interactive Scope Estimator
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F5F5EF] sm:text-3xl">
            Configure Your Estimated Investment
          </h2>
        </div>
        <span className="rounded-full border border-white/15 bg-[#101110] px-3 py-1 font-mono text-[11px] text-[#999D97]">
          Estimate only · Configurable
        </span>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-8">
          {/* 1. Website Type */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#999D97]">
              01 · Website Type
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {SITE_TYPES.map((type) => {
                const active = siteType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSiteType(type.id)}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 text-left transition-colors ${
                      active
                        ? "border-[#C5F36B] bg-[#C5F36B]/10 text-[#F5F5EF]"
                        : "border-white/10 bg-[#101110] text-[#999D97] hover:border-white/25 hover:text-[#F5F5EF]"
                    }`}
                  >
                    <span className="text-sm font-medium">{type.label}</span>
                    <span className="font-mono text-xs text-[#C5F36B]">
                      ${type.base.toLocaleString()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Page Count via Flick UI RubberSlider */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#999D97]">
              02 · Number of Pages
            </p>
            <div className="mt-3 rounded-2xl border border-white/10 bg-[#101110] p-5">
              <RubberSlider
                className="max-w-none"
                defaultValue={pages}
                label="Unique designed pages / templates"
                min={1}
                max={20}
                onValueChange={setPages}
              />
            </div>
          </div>

          {/* 3. Additional Functionality */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#999D97]">
              03 · Additional Functionality
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggleAddon(addon.id)}
                    className={`flex cursor-pointer items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-colors ${
                      checked
                        ? "border-[#C5F36B] bg-[#C5F36B]/10 text-[#F5F5EF]"
                        : "border-white/10 bg-[#101110] text-[#999D97] hover:border-white/25"
                    }`}
                  >
                    <span className="flex items-start gap-2.5 text-sm font-medium">
                      <span
                        className={`mt-0.5 grid size-4 shrink-0 place-items-center rounded border ${
                          checked
                            ? "border-[#C5F36B] bg-[#C5F36B] text-[#101110]"
                            : "border-white/25"
                        }`}
                      >
                        {checked && <Check className="size-3" />}
                      </span>
                      {addon.label}
                    </span>
                    <span className="shrink-0 font-mono text-xs text-[#C5F36B]">
                      +${addon.price.toLocaleString()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Maintenance Requirements */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#999D97]">
              04 · Maintenance Requirements
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {MAINTENANCE_PLANS.map((plan) => {
                const active = maintenance === plan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setMaintenance(plan.id)}
                    className={`cursor-pointer rounded-2xl border p-4 text-left transition-colors ${
                      active
                        ? "border-[#C5F36B] bg-[#C5F36B]/10 text-[#F5F5EF]"
                        : "border-white/10 bg-[#101110] text-[#999D97] hover:border-white/25"
                    }`}
                  >
                    <p className="text-xs font-medium">{plan.label}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Summary Output Box */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#C5F36B]/40 bg-[#101110] p-6 sm:p-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C5F36B]">
              Estimated Build Total
            </p>
            <div className="mt-4 flex items-baseline gap-2">
              <Odometer
                value={estimate}
                format={{
                  style: "currency",
                  currency: PRICING_CONFIG.currency,
                  maximumFractionDigits: 0,
                }}
                className="font-display text-5xl font-bold tracking-tight text-[#F5F5EF]"
              />
            </div>
            <p className="mt-2 font-mono text-xs text-[#999D97]">
              Estimated {pages} page{pages > 1 ? "s" : ""} · Configurable project estimate
            </p>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
              <div className="flex justify-between text-[#999D97]">
                <span>Selected Track</span>
                <span className="text-[#F5F5EF]">
                  {SITE_TYPES.find((t) => t.id === siteType)?.label}
                </span>
              </div>
              <div className="flex justify-between text-[#999D97]">
                <span>Optional Add-ons</span>
                <span className="text-[#F5F5EF]">{selectedAddons.length} selected</span>
              </div>
              <div className="flex justify-between text-[#999D97]">
                <span>Monthly Maintenance</span>
                <span className="font-mono text-[#C5F36B]">
                  {monthlyCost > 0 ? `$${monthlyCost}/mo est.` : "None"}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <Link
              href={`/contact?tier=${encodeURIComponent(
                SITE_TYPES.find((t) => t.id === siteType)?.label ?? "Custom"
              )}&estimate=${estimate}`}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C5F36B] px-6 text-sm font-semibold text-[#101110] transition-colors hover:bg-[#F5F5EF]"
            >
              <span>Lock Estimate in Enquiry</span>
              <ArrowUpRight className="size-4" />
            </Link>
            <p className="text-center font-mono text-[11px] text-[#999D97]">
              Final pricing is confirmed after Discovery scope review.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

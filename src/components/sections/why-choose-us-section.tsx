"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Layers, Monitor, Smartphone, Tablet, Zap } from "lucide-react";
import { DIFFERENTIATORS } from "@/data/stats";
import { SheenCard } from "@/components/ui/sheen-card";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function ResponsivePreviewDemo() {
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");

  const widthMap = {
    desktop: "w-full",
    tablet: "w-[72%]",
    mobile: "w-[44%]",
  };

  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-[#101110]/85 p-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#999D97]">
          Fluid Breakpoint Test
        </span>
        <div className="flex items-center gap-1">
          {[
            { id: "desktop" as const, icon: Monitor, label: "Desktop preview" },
            { id: "tablet" as const, icon: Tablet, label: "Tablet preview" },
            { id: "mobile" as const, icon: Smartphone, label: "Mobile preview" },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              type="button"
              aria-label={label}
              onClick={() => setViewport(id)}
              className={`grid size-7 cursor-pointer place-items-center rounded-lg border transition-colors ${
                viewport === id
                  ? "border-[#C5F36B] bg-[#C5F36B] text-[#101110]"
                  : "border-white/10 bg-[#171917] text-[#999D97] hover:text-[#F5F5EF]"
              }`}
            >
              <Icon className="size-3.5" />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex h-24 items-center justify-center">
        <div
          className={`h-full rounded-xl border border-[#C5F36B]/30 bg-[#171917] p-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${widthMap[viewport]}`}
        >
          <div className="flex items-center justify-between">
            <span className="h-2 w-10 rounded-full bg-[#C5F36B]" />
            <span className="h-2 w-6 rounded-full bg-white/20" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <span className="col-span-2 h-8 rounded bg-white/10" />
            <span className="col-span-1 h-8 rounded bg-[#C5F36B]/20" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        ".bento-why-card",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".bento-why-grid",
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const [designLed, perfFirst, responsiveAll, builtToScale] = DIFFERENTIATORS;

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#121412] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#F5F5EF]">
            NOT JUST ANOTHER{" "}
            <span className="text-[#C5F36B]">WEB DEVELOPMENT AGENCY.</span>
          </h2>
          <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#999D97] sm:text-lg">
            Every engagement pairs bespoke art direction with disciplined systems engineering so nothing breaks between concept and production.
          </p>
        </div>

        <div className="bento-why-grid mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: Design-led development with Flick UI SheenCard */}
          <article className="bento-why-card flex flex-col justify-between gap-8 rounded-3xl border border-white/10 bg-[#171917] p-6 sm:p-8 lg:col-span-7">
            <div className="grid items-center gap-6 md:grid-cols-[1.1fr_0.9fr]">
              <div>
                <span className="font-mono text-xs tracking-[0.18em] text-[#C5F36B]">
                  {designLed.number}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5EF] sm:text-3xl">
                  {designLed.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#999D97] sm:text-base">
                  {designLed.description}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#101110] px-3.5 py-1.5 font-mono text-xs text-[#F5F5EF]">
                  <span className="size-1.5 rounded-full bg-[#C5F36B]" />
                  <span>{designLed.metricValue}</span>
                </div>
              </div>

              <div>
                <SheenCard tone="obsidian" tilt={10} className="max-w-none">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C5F36B]">
                      VALENCE // SYSTEM
                    </span>
                    <span className="size-2.5 rounded-full bg-[#C5F36B]" />
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold text-[#F5F5EF]">
                      Craft in code
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#999D97]">
                      Typography · Tokens · Motion
                    </p>
                  </div>
                </SheenCard>
              </div>
            </div>
          </article>

          {/* Card 2: Performance-first engineering */}
          <article className="bento-why-card flex flex-col justify-between rounded-3xl border border-white/10 bg-[#171917] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.18em] text-[#C5F36B]">
                  {perfFirst.number}
                </span>
                <Zap className="size-5 text-[#C5F36B]" />
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5EF]">
                {perfFirst.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#999D97]">
                {perfFirst.description}
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#101110]/85 p-4">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#999D97]">GPU COMPOSITED BUDGET</span>
                <span className="text-[#C5F36B]">{perfFirst.metricValue}</span>
              </div>
              <div className="mt-3 space-y-2.5">
                {[
                  { label: "LCP Target", pct: "96%" },
                  { label: "INP Responsiveness", pct: "98%" },
                  { label: "CLS Stability", pct: "100%" },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between font-mono text-[10px] text-[#999D97]">
                      <span>{bar.label}</span>
                      <span>{bar.pct}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#C5F36B]"
                        style={{ width: bar.pct }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Card 3: Responsive across every device */}
          <article className="bento-why-card flex flex-col justify-between rounded-3xl border border-white/10 bg-[#171917] p-6 sm:p-8 lg:col-span-5">
            <div>
              <span className="font-mono text-xs tracking-[0.18em] text-[#C5F36B]">
                {responsiveAll.number}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5EF]">
                {responsiveAll.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#999D97]">
                {responsiveAll.description}
              </p>
            </div>
            <ResponsivePreviewDemo />
          </article>

          {/* Card 4: Built to scale with your business */}
          <article className="bento-why-card flex flex-col justify-between rounded-3xl border border-white/10 bg-[#171917] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs tracking-[0.18em] text-[#C5F36B]">
                  {builtToScale.number}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5EF] sm:text-3xl">
                  {builtToScale.title}
                </h3>
                <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[#999D97] sm:text-base">
                  {builtToScale.description}
                </p>
              </div>
              <Layers className="hidden size-6 shrink-0 text-[#C5F36B] sm:block" />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { layer: "01 / Tokens", desc: "Type, color & spacing primitives" },
                { layer: "02 / Modules", desc: "Typed sections & data configs" },
                { layer: "03 / Edge API", desc: "Validated routes & CMS hooks" },
              ].map((node, i) => (
                <div
                  key={node.layer}
                  className={`rounded-2xl border p-4 transition-colors ${
                    i === 1
                      ? "border-[#C5F36B]/40 bg-[#C5F36B]/10"
                      : "border-white/10 bg-[#101110]/80"
                  }`}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C5F36B]">
                    {node.layer}
                  </p>
                  <p className="mt-1.5 text-sm text-[#F5F5EF]/90">{node.desc}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

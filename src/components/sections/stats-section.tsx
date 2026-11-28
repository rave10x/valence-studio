"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { STUDIO_STATS } from "@/data/stats";
import { Odometer } from "@/components/ui/odometer";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activated, setActivated] = useState(false);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        setActivated(true);
        return;
      }

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
        onEnter: () => setActivated(true),
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative border-y border-white/10 bg-[#141614] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#999D97]">
            Configurable Studio Benchmarks (Demo Values)
          </p>
          <p className="font-mono text-[11px] text-[#C5F36B]">
            Editable in src/data/stats.ts
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {STUDIO_STATS.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col justify-between gap-4 bg-[#101110] p-7 sm:p-8"
            >
              <div className="flex items-baseline font-display text-5xl font-bold tracking-tight text-[#F5F5EF] sm:text-6xl">
                {stat.prefix && (
                  <span className="text-[#C5F36B]">{stat.prefix}</span>
                )}
                <Odometer
                  value={activated ? stat.value : 0}
                  format={{ maximumFractionDigits: 0 }}
                />
                {stat.suffix && (
                  <span className="text-[#C5F36B]">{stat.suffix}</span>
                )}
              </div>

              <div>
                <p className="text-sm font-medium text-[#F5F5EF]">{stat.label}</p>
                <p className="mt-1 font-mono text-[11px] text-[#999D97]">
                  {stat.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

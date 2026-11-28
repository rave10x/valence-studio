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
        start: "top 82%",
        once: true,
        onEnter: () => setActivated(true),
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative border-y border-white/12 bg-[#101110]"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 py-4 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span className="text-[#999D97]">
            Configurable Studio Benchmarks (Demo Values)
          </span>
          <span className="text-[#C5F36B]">Editable in src/data/stats.ts</span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {STUDIO_STATS.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col justify-between gap-6 py-10 sm:px-7 first:sm:pl-0 last:sm:pr-0"
            >
              <div className="flex items-baseline font-display text-5xl font-bold tracking-[-0.03em] tabular-nums text-[#F5F5EF] xl:text-6xl">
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

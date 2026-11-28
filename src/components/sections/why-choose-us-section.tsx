"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import { DIFFERENTIATORS } from "@/data/stats";
import { SheenCard } from "@/components/ui/sheen-card";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const VIEWPORTS = {
  desktop: {
    label: "Desktop 1440px",
    widthClass: "w-full",
    cols: "grid-cols-3",
    metrics: "LCP 0.8s · CLS 0.00",
    image: "/images/service-web-design.webp",
  },
  tablet: {
    label: "Tablet 768px",
    widthClass: "w-[74%]",
    cols: "grid-cols-2",
    metrics: "INP 24ms · 60 FPS",
    image: "/images/project-nexora.webp",
  },
  mobile: {
    label: "Mobile 390px",
    widthClass: "w-[46%]",
    cols: "grid-cols-1",
    metrics: "0px Overflow · Touch OK",
    image: "/images/service-webapp.webp",
  },
} as const;

export function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeDiff, setActiveDiff] = useState(0);
  const [viewport, setViewport] = useState<keyof typeof VIEWPORTS>("desktop");

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        ".craft-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const spec = VIEWPORTS[viewport];

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#101110] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-8 border-b border-white/12 pb-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5F36B]">
              [03] Engineering Standard
            </p>
            <h2 className="craft-reveal mt-3 font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-bold leading-[1.0] tracking-[-0.035em] text-[#F5F5EF]">
              NOT JUST ANOTHER{" "}
              <span className="text-[#C5F36B]">WEB AGENCY.</span>
            </h2>
          </div>

          <p className="craft-reveal max-w-[46ch] text-base leading-relaxed text-[#999D97] lg:pb-1">
            Every engagement pairs art direction with disciplined runtime budgets so micro-interactions stay crisp across phones, tablets, and ultra-wide displays.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-14">
          {/* Left: Ruled Standards Accordion + Tactile SheenCard */}
          <div className="craft-reveal flex flex-col gap-8">
            <div className="divide-y divide-white/12 border-y border-white/12">
              {DIFFERENTIATORS.map((item, idx) => {
                const isOpen = activeDiff === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveDiff(idx)}
                    className="group w-full cursor-pointer py-5 text-left transition-colors"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isOpen ? "text-[#C5F36B]" : "text-[#999D97]"
                          }`}
                        >
                          {item.number}
                        </span>
                        <h3
                          className={`font-display text-xl font-bold tracking-tight transition-colors sm:text-2xl ${
                            isOpen
                              ? "text-[#F5F5EF]"
                              : "text-[#F5F5EF]/65 group-hover:text-[#F5F5EF]"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>

                      <span className="font-mono text-[11px] tabular-nums text-[#C5F36B]">
                        {item.metricValue}
                      </span>
                    </div>

                    {isOpen && (
                      <p className="mt-3 pl-8 text-sm leading-relaxed text-[#999D97]">
                        {item.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C5F36B]">
                  Runtime Architecture
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#999D97]">
                  GPU-only transforms (`x`, `y`, `scale`, `opacity`), strict Next.js image aspect locking, and zero third-party script bloat.
                </p>
              </div>

              <SheenCard tone="obsidian" tilt={10} className="w-full sm:w-64">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C5F36B]">
                    VALENCE // LAB
                  </span>
                  <span className="size-2 rounded-full bg-[#C5F36B]" />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-[#F5F5EF]">
                    Craft in code
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#999D97]">
                    60 FPS · Modular SSR
                  </p>
                </div>
              </SheenCard>
            </div>
          </div>

          {/* Right: Live Interactive Breakpoint Workbench */}
          <div className="craft-reveal studio-panel overflow-hidden rounded-2xl border border-white/12 p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C5F36B]">
                  Responsive Verification Lab
                </p>
                <p className="mt-1 font-mono text-xs tabular-nums text-[#999D97]">
                  {spec.label} · {spec.metrics}
                </p>
              </div>

              <div className="flex items-center gap-1.5 rounded-full border border-white/12 bg-[#101110] p-1">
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
                    className={`grid size-8 cursor-pointer place-items-center rounded-full transition-all duration-200 active:scale-[0.94] ${
                      viewport === id
                        ? "bg-[#C5F36B] text-[#101110]"
                        : "text-[#999D97] hover:text-[#F5F5EF]"
                    }`}
                  >
                    <Icon className="size-3.5" />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex h-[320px] items-center justify-center rounded-xl border border-white/10 bg-[#0d0e0d] p-4 sm:p-6">
              <motion.div
                layout
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
                className={`flex h-full flex-col overflow-hidden rounded-xl border border-white/15 bg-[#151715] shadow-[0_24px_60px_rgba(0,0,0,0.75)] ${spec.widthClass}`}
              >
                <div className="flex items-center justify-between border-b border-white/10 bg-[#181a18] px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-white/25" />
                    <span className="size-2 rounded-full bg-white/25" />
                    <span className="size-2 rounded-full bg-[#C5F36B]" />
                  </div>
                  <span className="font-mono text-[10px] text-[#999D97]">
                    valence.studio
                  </span>
                </div>

                <div className="relative flex-1 overflow-hidden p-3">
                  <div className="relative h-full w-full overflow-hidden rounded-lg border border-white/10">
                    <Image
                      src={spec.image}
                      alt={`${spec.label} studio showcase layout`}
                      fill
                      sizes="560px"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#101110]/85 via-transparent to-transparent"
                    />
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between font-mono text-[10px]">
                      <span className="text-[#C5F36B]">{spec.label}</span>
                      <span className="text-[#F5F5EF]/80 tabular-nums">{spec.metrics}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

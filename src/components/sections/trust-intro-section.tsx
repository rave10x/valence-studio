"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ScrollVelocityText } from "@/components/ui/scroll-velocity-text";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PILLARS = [
  {
    id: "architecture",
    index: "01",
    label: "Editorial Architecture",
    metric: "100% Bespoke Grids",
    body: "Zero commodity templates. Every composition begins from real copy hierarchy, negative space cadence, and unmistakable brand contrast.",
  },
  {
    id: "motion",
    index: "02",
    label: "Motion Engineering",
    metric: "60 FPS Composited",
    body: "Choreographed GSAP timelines, Lenis momentum smoothing, and subtle Three.js atmosphere engineered exclusively on GPU properties.",
  },
  {
    id: "code",
    index: "03",
    label: "Full-Stack Code",
    metric: "Next.js 16 · TS",
    body: "Strongly typed App Router architecture with React 19, server-rendered routes, validated schemas, and clean handoff documentation.",
  },
  {
    id: "speed",
    index: "04",
    label: "Sub-Second Delivery",
    metric: "<1.0s Target LCP",
    body: "Code-split 3D modules, AVIF/WebP asset pipelines, and strict Core Web Vitals budgets verified across real viewport breakpoints.",
  },
];

export function TrustIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePillar, setActivePillar] = useState(0);
  const current = PILLARS[activePillar] ?? PILLARS[0];

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        ".trust-reveal",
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

      gsap.fromTo(
        ".trust-parallax-img",
        { scale: 1.08, yPercent: -4 },
        {
          scale: 1,
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: ".trust-stage-wrap",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#101110] pt-24 lg:pt-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Swiss ruled top editorial statement */}
        <div className="grid gap-8 border-b border-white/12 pb-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <h2 className="trust-reveal font-display text-[clamp(2.2rem,4.6vw,4.35rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F5EF]">
            GOOD DESIGN GETS ATTENTION.{" "}
            <span className="text-[#C5F36B]">GREAT DEVELOPMENT MAKES IT WORK.</span>
          </h2>

          <p className="trust-reveal max-w-[46ch] text-base leading-relaxed text-[#999D97] lg:pb-1">
            Valence unites art direction and software engineering inside one team—delivering bespoke digital flagships without the friction between Figma frames and production builds.
          </p>
        </div>

        {/* Asymmetric Manifesto Split */}
        <div className="grid gap-10 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-20">
          {/* Interactive Discipline Ledger */}
          <div className="flex flex-col justify-between gap-8">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {PILLARS.map((pillar, idx) => {
                const isSelected = activePillar === idx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillar(idx)}
                    onMouseEnter={() => setActivePillar(idx)}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isSelected ? "pl-3" : "hover:pl-2"
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isSelected ? "text-[#C5F36B]" : "text-[#999D97]"
                        }`}
                      >
                        {pillar.index}
                      </span>
                      <span
                        className={`font-display text-xl font-semibold tracking-tight transition-colors sm:text-2xl ${
                          isSelected
                            ? "text-[#F5F5EF]"
                            : "text-[#F5F5EF]/55 group-hover:text-[#F5F5EF]/85"
                        }`}
                      >
                        {pillar.label}
                      </span>
                    </div>

                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums transition-colors ${
                        isSelected ? "text-[#C5F36B]" : "text-[#999D97]/70"
                      }`}
                    >
                      {pillar.metric}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="border-l-2 border-[#C5F36B] pl-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C5F36B]">
                {current.index} // {current.label}
              </p>
              <p className="mt-2.5 text-base leading-relaxed text-[#F5F5EF]/88">
                {current.body}
              </p>
            </div>
          </div>

          {/* Monolith photographic centerpiece with scroll scrub */}
          <div className="trust-stage-wrap flex flex-col gap-4">
            <div className="studio-photo-frame relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#171917]">
              <Image
                src="/images/about-sculpture.webp"
                alt="Brutalist architectural 3D monolith sculpture with an electric lime light slit"
                fill
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="trust-parallax-img object-cover will-change-transform"
              />
            </div>

            <div className="grid grid-cols-3 divide-x divide-white/10 border border-white/10 bg-[#141614] py-3.5 text-center sm:text-left">
              <div className="px-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#999D97]">
                  Discipline
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[#F5F5EF] sm:text-base">
                  Design + Code
                </p>
              </div>
              <div className="px-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#999D97]">
                  Architecture
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[#F5F5EF] sm:text-base">
                  App Router SSR
                </p>
              </div>
              <div className="px-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#999D97]">
                  Philosophy
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[#C5F36B] sm:text-base">
                  Zero Filler
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Opposing dual scroll-velocity typography strips */}
      <div className="mt-6 space-y-2 border-y border-white/10 bg-[#131513] py-6">
        <ScrollVelocityText
          baseVelocity={-2.8}
          className="font-display text-3xl font-bold uppercase tracking-tight text-[#F5F5EF] sm:text-4xl"
        >
          DESIGN ENGINEERING <span className="mx-5 text-[#C5F36B]">/</span> CREATIVE SYSTEMS{" "}
          <span className="mx-5 text-[#C5F36B]">/</span> INTERACTIVE FLAGSHIPS{" "}
          <span className="mx-5 text-[#C5F36B]">/</span> MOTION DIRECTION{" "}
          <span className="mx-5 text-[#C5F36B]">/</span>
        </ScrollVelocityText>
        <ScrollVelocityText
          baseVelocity={2.4}
          className="font-mono text-xs uppercase tracking-[0.26em] text-[#999D97]"
        >
          NEXT.JS 16 <span className="mx-4 text-[#C5F36B]">·</span> REACT 19{" "}
          <span className="mx-4 text-[#C5F36B]">·</span> GSAP SCROLLTRIGGER{" "}
          <span className="mx-4 text-[#C5F36B]">·</span> THREE.JS{" "}
          <span className="mx-4 text-[#C5F36B]">·</span> TYPESCRIPT{" "}
          <span className="mx-4 text-[#C5F36B]">·</span> LENIS{" "}
          <span className="mx-4 text-[#C5F36B]">·</span>
        </ScrollVelocityText>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PROCESS_STEPS } from "@/data/process";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".process-steps-list",
              start: "top 68%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
      }

      const steps = gsap.utils.toArray<HTMLElement>(".process-step-row");
      steps.forEach((step, idx) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 60%",
          end: "bottom 42%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    },
    { scope: sectionRef }
  );

  const currentStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#121412] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5F36B]">
              [04] Execution Workflow
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,4rem)] font-bold leading-[1.0] tracking-[-0.035em] text-[#F5F5EF]">
              FROM FIRST IDEA TO{" "}
              <span className="text-[#C5F36B]">FINAL LAUNCH.</span>
            </h2>
          </div>

          <Link
            href="/process"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#F5F5EF]/80 transition-colors hover:text-[#C5F36B]"
          >
            <span>Explore full 7-stage process</span>
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
          {/* Left: Compact Architectural Timeline Ledger */}
          <div className="process-steps-list relative pl-8 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2.5 w-px bg-white/12 sm:left-3"
            >
              <div
                ref={progressLineRef}
                className="h-full w-full origin-top bg-[#C5F36B]"
                style={{ transform: "scaleY(0)" }}
              />
            </div>

            <div className="divide-y divide-white/12 border-y border-white/12">
              {PROCESS_STEPS.map((step, index) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`process-step-row relative block w-full cursor-pointer py-7 text-left transition-all duration-300 ${
                      isActive ? "opacity-100" : "opacity-55 hover:opacity-85"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-8 -left-[30px] size-3.5 rounded-full border transition-colors sm:-left-[34px] ${
                        isActive
                          ? "border-[#C5F36B] bg-[#C5F36B]"
                          : "border-white/25 bg-[#121412]"
                      }`}
                    />

                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs tabular-nums tracking-[0.18em] text-[#C5F36B]">
                          {step.stepNumber}
                        </span>
                        <h3 className="font-display text-2xl font-bold text-[#F5F5EF] sm:text-3xl">
                          {step.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#999D97]">
                        Phase {step.stepNumber}
                      </span>
                    </div>

                    <p className="mt-2.5 pl-8 text-base font-medium text-[#F5F5EF]/90">
                      {step.summary}
                    </p>
                    <p className="mt-2 pl-8 text-sm leading-relaxed text-[#999D97]">
                      {step.details}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 pl-8">
                      {step.deliverables.map((d) => (
                        <span
                          key={d}
                          className="border border-white/12 bg-[#101110] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#999D97]"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Architectural Dossier Frame */}
          <div className="lg:sticky lg:top-28">
            <div className="studio-photo-frame relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#171917]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.id}
                  initial={{ opacity: 0.25, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentStep.image}
                    alt={currentStep.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-6 bottom-5 z-10 flex items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C5F36B]">
                    STEP {currentStep.stepNumber}
                  </span>
                  <p className="font-display text-2xl font-bold text-[#F5F5EF]">
                    {currentStep.title}
                  </p>
                </div>

                <div className="flex gap-1.5">
                  {PROCESS_STEPS.map((s, idx) => (
                    <span
                      key={s.id}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        idx === activeIndex ? "w-6 bg-[#C5F36B]" : "w-2 bg-white/30"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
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
              start: "top 65%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
      }

      const steps = gsap.utils.toArray<HTMLElement>(".process-step-card");
      steps.forEach((step, idx) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 58%",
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
      className="relative border-t border-white/10 bg-[#101110] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5F36B]">
            Workflow
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,4rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#F5F5EF]">
            FROM FIRST IDEA TO <span className="text-[#C5F36B]">FINAL LAUNCH.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
          {/* Left: Scroll-linked vertical steps with progress rail */}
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

            <div className="space-y-6">
              {PROCESS_STEPS.map((step, index) => {
                const isActive = activeIndex === index;
                return (
                  <article
                    key={step.id}
                    onClick={() => setActiveIndex(index)}
                    className={`process-step-card relative cursor-pointer rounded-3xl border p-6 transition-all duration-400 sm:p-8 ${
                      isActive
                        ? "border-[#C5F36B]/55 bg-[#171917] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                        : "border-white/10 bg-[#121412]/70 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-8 -left-[30px] grid size-4 place-items-center rounded-full border transition-colors sm:-left-[34px] ${
                        isActive
                          ? "border-[#C5F36B] bg-[#C5F36B]"
                          : "border-white/25 bg-[#101110]"
                      }`}
                    />

                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs tracking-[0.18em] text-[#C5F36B]">
                        {step.stepNumber}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#999D97]">
                        Phase {step.stepNumber}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5EF] sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-base font-medium text-[#F5F5EF]/90">
                      {step.summary}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#999D97]">
                      {step.details}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {step.deliverables.map((d) => (
                        <span
                          key={d}
                          className="rounded-full border border-white/10 bg-[#101110] px-3 py-1 font-mono text-[11px] text-[#999D97]"
                        >
                          {d}
                        </span>
                      ))}
                    </div>

                    {/* Mobile / tablet inline visual */}
                    <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 lg:hidden">
                      <Image
                        src={step.image}
                        alt={step.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky synchronized visual panel on desktop */}
          <div className="hidden lg:sticky lg:top-28 lg:block">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#171917] shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
              {PROCESS_STEPS.map((step, index) => (
                <div
                  key={step.id}
                  className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    activeIndex === index
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105 pointer-events-none"
                  }`}
                >
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="46vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101110]/85 via-transparent to-transparent"
                  />
                </div>
              ))}

              <div className="absolute inset-x-6 bottom-6 z-10 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
                    Step {currentStep.stepNumber}
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-[#F5F5EF]">
                    {currentStep.title}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  {PROCESS_STEPS.map((step, index) => (
                    <button
                      key={step.id}
                      type="button"
                      aria-label={`Jump to ${step.title}`}
                      onClick={() => setActiveIndex(index)}
                      className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                        activeIndex === index
                          ? "w-7 bg-[#C5F36B]"
                          : "w-2 bg-white/30 hover:bg-white/60"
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

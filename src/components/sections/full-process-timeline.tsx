"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FULL_PROCESS_STEPS } from "@/data/about";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FullProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      if (railRef.current) {
        gsap.fromTo(
          railRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".full-process-steps",
              start: "top 65%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
      }

      const cards = gsap.utils.toArray<HTMLElement>(".full-process-card");
      cards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActive(idx),
          onEnterBack: () => setActive(idx),
        });
      });
    },
    { scope: containerRef }
  );

  const current = FULL_PROCESS_STEPS[active] ?? FULL_PROCESS_STEPS[0];

  return (
    <div ref={containerRef} className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
        <div className="full-process-steps relative pl-8 sm:pl-10">
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-2.5 w-px bg-white/12 sm:left-3">
            <div
              ref={railRef}
              className="h-full w-full origin-top bg-[#C5F36B]"
              style={{ transform: "scaleY(0)" }}
            />
          </div>

          <div className="space-y-6">
            {FULL_PROCESS_STEPS.map((step, index) => {
              const isActive = active === index;
              return (
                <article
                  key={step.id}
                  onClick={() => setActive(index)}
                  className={`full-process-card relative cursor-pointer rounded-3xl border p-6 transition-all duration-400 sm:p-8 ${
                    isActive
                      ? "border-[#C5F36B]/55 bg-[#171917] shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
                      : "border-white/10 bg-[#121412]/75 opacity-75 hover:opacity-100"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-8 -left-[30px] grid size-4 place-items-center rounded-full border transition-colors sm:-left-[34px] ${
                      isActive ? "border-[#C5F36B] bg-[#C5F36B]" : "border-white/25 bg-[#101110]"
                    }`}
                  />

                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.18em] text-[#C5F36B]">
                      {step.number}
                    </span>
                    <span className="rounded-full border border-white/12 bg-[#101110] px-3 py-1 font-mono text-[11px] text-[#999D97]">
                      {step.timeline}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-bold text-[#F5F5EF] sm:text-3xl">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-base font-medium text-[#F5F5EF]/90">
                    {step.summary}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#999D97]">
                    {step.explanation}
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

                  <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 lg:hidden">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="hidden lg:sticky lg:top-28 lg:block">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#171917] shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
            {FULL_PROCESS_STEPS.map((step, index) => (
              <div
                key={step.id}
                className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active === index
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#101110]/90 via-transparent to-transparent" />
              </div>
            ))}

            <div className="absolute inset-x-6 bottom-6 z-10 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
                  Step {current.number} · {current.timeline}
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-[#F5F5EF]">
                  {current.title}
                </p>
              </div>
              <div className="flex gap-1.5">
                {FULL_PROCESS_STEPS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Jump to ${s.title}`}
                    onClick={() => setActive(idx)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                      active === idx ? "w-6 bg-[#C5F36B]" : "w-2 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

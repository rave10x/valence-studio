"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SITE_CONFIG } from "@/config/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function TrustIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        ".trust-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".trust-image-mask",
        { clipPath: "inset(12% 0% 12% 0% round 24px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".trust-image-mask",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.to(".trust-marquee-track", {
        xPercent: -50,
        duration: 24,
        ease: "none",
        repeat: -1,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#101110] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h2 className="trust-reveal font-display text-[clamp(2rem,4.1vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#F5F5EF] text-balance">
              GOOD DESIGN GETS ATTENTION.{" "}
              <span className="text-[#C5F36B]">GREAT DEVELOPMENT MAKES IT WORK.</span>
            </h2>
            <p className="trust-reveal mt-6 max-w-[58ch] text-base leading-relaxed text-[#999D97] sm:text-lg">
              Valence brings brand strategy, visual systems, and full-stack engineering under one roof. We skip bloated templates and build tailored digital flagships engineered for clarity, kinetic restraint, and measurable speed.
            </p>
            <div className="trust-reveal mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#999D97]">
                  Discipline
                </p>
                <p className="mt-1.5 font-display text-lg font-semibold text-[#F5F5EF]">
                  Design + Code
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#999D97]">
                  Architecture
                </p>
                <p className="mt-1.5 font-display text-lg font-semibold text-[#F5F5EF]">
                  App Router SSR
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#999D97]">
                  Philosophy
                </p>
                <p className="mt-1.5 font-display text-lg font-semibold text-[#C5F36B]">
                  Zero Filler
                </p>
              </div>
            </div>
          </div>

          <div className="trust-image-mask relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-[#171917]">
            <Image
              src="/images/about-sculpture.webp"
              alt="Brutalist architectural 3D monolith sculpture with an electric lime light slit"
              fill
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Single GSAP horizontal discipline marquee */}
      <div className="mt-20 border-y border-white/10 bg-[#141614] py-6">
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="trust-marquee-track flex shrink-0 items-center">
            {Array.from({ length: 4 }, (_, copyIndex) => (
              <div
                key={copyIndex}
                aria-hidden={copyIndex > 0}
                className="flex shrink-0 items-center"
              >
                {SITE_CONFIG.tickerKeywords.map((word) => (
                  <span key={`${copyIndex}-${word}`} className="inline-flex items-center">
                    <span className="px-6 font-display text-2xl font-bold tracking-[0.06em] text-[#F5F5EF] sm:px-8 sm:text-4xl">
                      {word}
                    </span>
                    <span className="font-mono text-xl text-[#C5F36B] sm:text-2xl">/</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

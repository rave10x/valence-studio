"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FAQ_ITEMS } from "@/data/faq";
import { FoldAccordion } from "@/components/ui/fold-accordion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        ".faq-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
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

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#101110] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="faq-reveal">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5F36B]">
              [06] Quick Clarity
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#F5F5EF]">
              QUESTIONS,{" "}
              <span className="text-[#C5F36B]">ANSWERED CLEARLY.</span>
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[#999D97]">
              Everything you need to know about timelines, ownership, hosting, maintenance, and how we structure engagements.
            </p>
          </div>

          <div className="faq-reveal">
            <FoldAccordion
              className="max-w-none"
              defaultOpen={FAQ_ITEMS[0]?.id}
              items={FAQ_ITEMS}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

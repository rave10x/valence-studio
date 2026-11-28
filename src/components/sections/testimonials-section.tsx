"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SAMPLE_TESTIMONIALS } from "@/data/testimonials";
import { FoilTestimonialDeck } from "@/components/ui/foil-testimonial";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        ".testimonials-reveal",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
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
      ref={sectionRef}
      className="relative overflow-hidden bg-[#101110] py-24 lg:py-32"
    >
      <div aria-hidden="true" className="studio-dot-bg pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="testimonials-reveal flex flex-col justify-between gap-4 border-b border-white/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5F36B]">
              Sample Testimonials (Placeholder Copy)
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4.2vw,3.7rem)] font-bold leading-[1.0] tracking-[-0.035em] text-[#F5F5EF]">
              WORDS BUILT AROUND{" "}
              <span className="text-[#C5F36B]">OUTCOMES.</span>
            </h2>
          </div>
          <p className="max-w-[42ch] text-sm text-[#999D97] sm:text-base">
            Drag sideways, use arrow keys, or click any card to flip and inspect sample performance metrics.
          </p>
        </div>

        <div className="testimonials-reveal mt-12">
          <FoilTestimonialDeck
            items={SAMPLE_TESTIMONIALS.map((item) => ({
              avatar: item.avatar,
              company: item.company,
              metric: item.metric,
              name: item.name,
              quote: item.quote,
              rating: item.rating,
              role: item.role,
            }))}
          />
        </div>
      </div>
    </section>
  );
}

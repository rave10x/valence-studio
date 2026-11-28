"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_DETAILS } from "@/data/services-detail";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICE_DETAILS[activeIndex] ?? SERVICE_DETAILS[0];

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        ".service-ledger-row",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".service-ledger-list",
            start: "top 82%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const scopeProject = (serviceName: string) => {
    window.dispatchEvent(
      new CustomEvent("valence:select-service", { detail: { service: serviceName } })
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#121412] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5F36B]">
              [02] Capabilities Matrix
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,4.1rem)] font-bold leading-[0.99] tracking-[-0.035em] text-[#F5F5EF]">
              WHAT WE ENGINEER.
            </h2>
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#F5F5EF]/80 transition-colors hover:text-[#C5F36B]"
          >
            <span>Explore full capability specs</span>
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
          {/* Left: Ruled Interactive Typographic Ledger */}
          <div className="service-ledger-list divide-y divide-white/12 border-b border-white/12">
            {SERVICE_DETAILS.map((service, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={service.slug}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={`service-ledger-row group transition-colors duration-300 ${
                    isActive ? "bg-[#171A17]" : "hover:bg-[#151815]"
                  }`}
                >
                  <div className="flex flex-row items-center justify-between gap-4 px-4 py-5 sm:px-6 sm:py-6">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="flex flex-1 cursor-pointer items-baseline gap-5 text-left focus-visible:outline-none"
                    >
                      <span
                        className={`font-mono text-xs tabular-nums tracking-[0.16em] transition-colors ${
                          isActive ? "text-[#C5F36B]" : "text-[#999D97]"
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h3
                          className={`font-display text-2xl font-bold tracking-tight transition-all duration-300 sm:text-3xl ${
                            isActive
                              ? "translate-x-1.5 text-[#F5F5EF]"
                              : "text-[#F5F5EF]/75 group-hover:translate-x-1 group-hover:text-[#F5F5EF]"
                          }`}
                        >
                          {service.name}
                        </h3>
                        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#999D97]">
                          {service.eyebrow}
                        </p>
                      </div>
                    </button>

                    <div className="flex shrink-0 items-center gap-3">
                      <Link
                        href={`/services/${service.slug}`}
                        aria-label={`Explore ${service.name} specification`}
                        className={`grid size-10 place-items-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.94] ${
                          isActive
                            ? "border-[#C5F36B] bg-[#C5F36B] text-[#101110]"
                            : "border-white/15 text-[#F5F5EF] hover:border-[#C5F36B] hover:text-[#C5F36B]"
                        }`}
                      >
                        <ArrowUpRight className="size-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Architectural Photography & Dossier Stage */}
          <div className="lg:sticky lg:top-28">
            <div className="studio-panel overflow-hidden rounded-2xl border border-white/12">
              <div className="studio-photo-frame relative aspect-[4/3] w-full overflow-hidden bg-[#171917]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.slug}
                    initial={{ opacity: 0.2, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.38, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeService.image}
                      alt={activeService.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 38vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-x-5 bottom-4 z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-[#C5F36B]">
                    {activeService.number} // {activeService.name}
                  </span>
                  <span className="text-[#F5F5EF]/80 tabular-nums">
                    0{activeIndex + 1} / 0{SERVICE_DETAILS.length}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-sm leading-relaxed text-[#F5F5EF]/88">
                  {activeService.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {activeService.tools.slice(0, 4).map((tool) => (
                    <span
                      key={tool}
                      className="border border-white/12 bg-[#101110] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#999D97]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <Link
                    href={`/services/${activeService.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C5F36B] transition-opacity hover:opacity-80"
                  >
                    <span>Read full spec</span>
                    <ArrowUpRight className="size-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => scopeProject(activeService.name)}
                    className="cursor-pointer rounded-full border border-white/20 bg-[#101110] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5EF] transition-all duration-200 hover:border-[#C5F36B] hover:text-[#C5F36B] active:scale-[0.97]"
                  >
                    Scope this service
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

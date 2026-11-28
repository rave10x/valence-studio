"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import type { ServiceItem } from "@/types";
import { GlareHover } from "@/components/ui/glare-hover";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function ServiceDiagram({ type }: { type: ServiceItem["visualType"] }) {
  switch (type) {
    case "grid-wireframe":
      return (
        <div className="grid h-20 grid-cols-4 gap-1.5 rounded-xl border border-white/10 bg-[#101110]/80 p-2.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
          <div className="col-span-2 rounded bg-[#C5F36B]/25 border border-[#C5F36B]/40" />
          <div className="col-span-2 rounded bg-white/8" />
          <div className="col-span-1 rounded bg-white/8" />
          <div className="col-span-3 rounded bg-white/12" />
        </div>
      );
    case "code-architecture":
      return (
        <div className="flex h-20 flex-col justify-center gap-2 rounded-xl border border-white/10 bg-[#101110]/80 p-3 font-mono text-[10px] text-[#999D97] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-8 rounded-full bg-[#C5F36B]" />
            <span className="h-1.5 w-16 rounded-full bg-white/20" />
          </div>
          <div className="flex items-center gap-2 pl-3">
            <span className="h-1.5 w-12 rounded-full bg-white/30" />
            <span className="h-1.5 w-10 rounded-full bg-[#C5F36B]/55" />
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-14 rounded-full bg-white/15" />
          </div>
        </div>
      );
    case "commerce-checkout":
      return (
        <div className="flex h-20 items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#101110]/80 p-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
          <div className="size-12 rounded-lg border border-white/15 bg-gradient-to-br from-white/12 to-transparent" />
          <div className="flex-1 space-y-1.5">
            <div className="h-2 w-16 rounded bg-white/25" />
            <div className="h-2 w-10 rounded bg-white/10" />
          </div>
          <span className="rounded-full bg-[#C5F36B] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#101110]">
            PAY
          </span>
        </div>
      );
    case "app-telemetry":
      return (
        <div className="flex h-20 items-end gap-1.5 rounded-xl border border-white/10 bg-[#101110]/80 p-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
          {[35, 62, 48, 86, 68, 94].map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-sm transition-all duration-500 ${
                i === 5
                  ? "bg-[#C5F36B]"
                  : "bg-white/15 group-hover:bg-white/28"
              }`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      );
    case "design-tokens":
      return (
        <div className="flex h-20 items-center gap-2.5 rounded-xl border border-white/10 bg-[#101110]/80 p-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
          <span className="size-8 rounded-full bg-[#C5F36B]" />
          <span className="size-8 rounded-full border border-white/20 bg-[#F5F5EF]" />
          <span className="size-8 rounded-full border border-white/20 bg-[#222522]" />
          <span className="ml-auto font-mono text-[10px] text-[#999D97]">TOKENS</span>
        </div>
      );
    case "vitals-meter":
      return (
        <div className="flex h-20 flex-col justify-between rounded-xl border border-white/10 bg-[#101110]/80 p-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="text-[#999D97]">CWV TARGET</span>
            <span className="text-[#C5F36B]">99</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[94%] rounded-full bg-[#C5F36B] transition-all duration-500 group-hover:w-full" />
          </div>
        </div>
      );
    case "search-index":
      return (
        <div className="flex h-20 flex-col justify-center gap-2 rounded-xl border border-white/10 bg-[#101110]/80 p-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#C5F36B]" />
            <span className="h-2 w-24 rounded bg-white/25" />
          </div>
          <div className="h-1.5 w-32 rounded bg-white/12" />
          <div className="h-1.5 w-20 rounded bg-white/10" />
        </div>
      );
    case "uptime-pulse":
      return (
        <div className="flex h-20 items-center justify-between rounded-xl border border-white/10 bg-[#101110]/80 p-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
          <div className="flex items-center gap-2">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#C5F36B] opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-[#C5F36B]" />
            </span>
            <span className="font-mono text-[11px] text-[#F5F5EF]">SLA READY</span>
          </div>
          <span className="font-mono text-[11px] text-[#999D97]">24/7</span>
        </div>
      );
  }
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        ".service-card-item",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".services-grid-wrap",
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const selectService = (serviceName: string) => {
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
      className="relative border-t border-white/10 bg-[#101110] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5F36B]">
              Capabilities
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#F5F5EF]">
              WHAT WE DO BEST.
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

        <div className="services-grid-wrap mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {SERVICES.map((service) => (
            <div key={service.id} className={`service-card-item ${service.gridSpan}`}>
              <GlareHover
                color="rgba(197, 243, 107, 0.14)"
                duration={0.65}
                className="h-full rounded-3xl"
              >
                <article
                  onClick={() => selectService(service.name)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectService(service.name);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  data-cursor="DISCUSS"
                  className="group flex h-full cursor-pointer flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-[#151715] p-6 transition-colors duration-300 hover:border-[#C5F36B]/45 hover:bg-[#191C19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5F36B] sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs tracking-[0.18em] text-[#C5F36B]">
                        {service.number}
                      </span>
                      <span className="grid size-9 place-items-center rounded-full border border-white/12 text-[#F5F5EF] transition-all duration-300 group-hover:border-[#C5F36B] group-hover:bg-[#C5F36B] group-hover:text-[#101110]">
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#F5F5EF] transition-transform duration-300 group-hover:translate-x-1">
                      {service.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#999D97] transition-transform duration-300 group-hover:translate-x-0.5">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <ServiceDiagram type={service.visualType} />
                    <div className="flex flex-wrap gap-2">
                      {service.deliverables.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-[#101110]/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#999D97]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </GlareHover>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

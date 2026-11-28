"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { DirectionalButton } from "@/components/ui/directional-button";
import { ClickSpark } from "@/components/ui/click-spark";
import { MagneticWrapper } from "@/components/animations/magnetic-wrapper";

gsap.registerPlugin(useGSAP);

const HeroSculpture = dynamic(
  () => import("@/components/three/hero-sculpture").then((m) => m.HeroSculpture),
  { ssr: false }
);

const HEADLINE_LINES = [
  { text: "WE BUILD ", accent: "DIGITAL", suffix: "" },
  { text: "", accent: "EXPERIENCES", suffix: " THAT" },
  { text: "", accent: "MOVE", suffix: " BUSINESSES." },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isDesktop && !reduce) {
      setEnable3D(true);
    }
  }, []);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(".hero-grid-layer", { opacity: 0 }, { opacity: 1, duration: 0.6 })
        .fromTo(
          ".hero-badge",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          "-=0.35"
        )
        .fromTo(
          ".hero-line-inner",
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1 },
          "-=0.25"
        )
        .fromTo(
          ".hero-support",
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          "-=0.4"
        )
        .fromTo(
          ".hero-cta-item",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 },
          "-=0.35"
        )
        .fromTo(
          ".hero-visual-frame",
          { scale: 0.94, y: 24, opacity: 0 },
          { scale: 1, y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
          "-=0.65"
        )
        .fromTo(
          ".hero-scroll-cue",
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          "-=0.3"
        );
    },
    { scope: sectionRef }
  );

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#101110] pt-24 pb-10"
    >
      <div aria-hidden="true" className="hero-grid-layer studio-grid-bg pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px] bg-gradient-to-b from-[#C5F36B]/[0.04] via-transparent to-transparent"
      />

      <div className="relative mx-auto grid w-full max-w-[1400px] flex-1 items-center gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:px-10 lg:py-12">
        <div className="min-w-0">
          <div className="hero-badge inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#171917] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F5EF]">
            <span className="size-2 rounded-full bg-[#C5F36B]" />
            <span>Creative Web Engineering Studio</span>
          </div>

          <h1 className="mt-7 font-display text-[clamp(2.45rem,5.4vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F5EF]">
            {HEADLINE_LINES.map((line, index) => (
              <span key={index} className="block overflow-hidden py-0.5">
                <span className="hero-line-inner block">
                  {line.text}
                  <span className="text-[#C5F36B]">{line.accent}</span>
                  {line.suffix}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-support mt-6 max-w-[54ch] text-base leading-relaxed text-[#999D97] sm:text-lg">
            We design and develop high-performance websites and digital products that turn ambitious ideas into meaningful online experiences.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <div className="hero-cta-item">
              <ClickSpark>
                <MagneticWrapper>
                  <DirectionalButton
                    variant="primary"
                    onClick={() => scrollTo("contact")}
                    data-cursor="START"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="size-4" />
                  </DirectionalButton>
                </MagneticWrapper>
              </ClickSpark>
            </div>

            <div className="hero-cta-item">
              <DirectionalButton
                variant="outline"
                onClick={() => scrollTo("work")}
                data-cursor="WORK"
              >
                <span>Explore Our Work</span>
              </DirectionalButton>
            </div>
          </div>
        </div>

        <div className="hero-visual-frame relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#141614] shadow-[0_32px_90px_rgba(0,0,0,0.65)] lg:aspect-[16/13]">
            <Image
              src="/images/hero-abstract-3d.webp"
              alt="Abstract 3D brushed titanium and glass geometric sculpture with electric lime edge accents"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="object-cover opacity-85"
            />
            {enable3D && (
              <div className="absolute inset-0 z-10 mix-blend-screen opacity-90">
                <HeroSculpture />
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#101110]/70 via-transparent to-[#C5F36B]/10"
            />
            <div className="pointer-events-none absolute inset-x-5 bottom-5 z-20 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F5EF]/75">
              <span>VALENCE // 3D ENGINE</span>
              <span className="text-[#C5F36B]">60 FPS REALTIME</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 border-t border-white/10 px-4 pt-6 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => scrollTo("about")}
          className="hero-scroll-cue group inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#999D97] transition-colors hover:text-[#C5F36B]"
        >
          <span className="grid size-8 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-[#C5F36B]">
            <ArrowDown className="size-3.5 animate-bounce" />
          </span>
          <span>Scroll to explore</span>
        </button>

        <div className="hidden items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999D97] sm:flex">
          <span>NEXT.JS 16 + REACT 19</span>
          <span className="size-1 rounded-full bg-[#C5F36B]" />
          <span>GSAP + THREE.JS</span>
        </div>
      </div>
    </section>
  );
}

"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { DirectionalButton } from "@/components/ui/directional-button";
import { ClickSpark } from "@/components/ui/click-spark";
import { MagneticWrapper } from "@/components/animations/magnetic-wrapper";

gsap.registerPlugin(useGSAP);

const HeroAtmosphere = dynamic(
  () => import("@/components/three/hero-atmosphere").then((m) => m.HeroAtmosphere),
  { ssr: false }
);

const HEADLINE_LINES = [
  { text: "WE BUILD ", accent: "DIGITAL", suffix: "" },
  { text: "", accent: "EXPERIENCES", suffix: " THAT" },
  { text: "", accent: "MOVE", suffix: " BUSINESSES." },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const copyLayerRef = useRef<HTMLDivElement>(null);
  const [enableAtmosphere, setEnableAtmosphere] = useState(false);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isDesktop && !reduce) {
      setEnableAtmosphere(true);
    }
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!reduce) {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(
          ".hero-bg-stage",
          { opacity: 0.2, scale: 1.03 },
          { opacity: 1, scale: 1, duration: 0.75 }
        )
          .fromTo(
            ".hero-meta-bar",
            { y: -10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45 },
            0.05
          )
          .fromTo(
            ".hero-line-inner",
            { yPercent: 105, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.65, stagger: 0.08 },
            0.12
          )
          .fromTo(
            ".hero-dossier",
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55 },
            0.35
          );
      }

      const spot = spotRef.current;
      const bg = bgRef.current;
      const copyLayer = copyLayerRef.current;
      if (
        reduce ||
        !spot ||
        !window.matchMedia("(hover: hover) and (pointer: fine)").matches
      ) {
        return;
      }

      const light = { x: section.clientWidth * 0.68, y: section.clientHeight * 0.45 };
      const paint = () => {
        spot.style.setProperty("--mx", `${light.x}px`);
        spot.style.setProperty("--my", `${light.y}px`);
      };
      paint();

      const xTo = gsap.quickTo(light, "x", { duration: 0.8, ease: "power3", onUpdate: paint });
      const yTo = gsap.quickTo(light, "y", { duration: 0.8, ease: "power3", onUpdate: paint });
      const bgXTo = bg ? gsap.quickTo(bg, "x", { duration: 1.2, ease: "power3" }) : null;
      const bgYTo = bg ? gsap.quickTo(bg, "y", { duration: 1.2, ease: "power3" }) : null;
      const copyXTo = copyLayer ? gsap.quickTo(copyLayer, "x", { duration: 1.2, ease: "power3" }) : null;

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const rect = section.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        xTo(px);
        yTo(py);
        const nx = px / rect.width - 0.5;
        const ny = py / rect.height - 0.5;
        bgXTo?.(nx * 22);
        bgYTo?.(ny * 14);
        copyXTo?.(nx * -8);
      };

      section.addEventListener("pointermove", onMove, { passive: true });
      return () => {
        section.removeEventListener("pointermove", onMove);
      };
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
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#101110] pt-24"
    >
      {/* Full-bleed sculptural studio backdrop */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="hero-bg-stage pointer-events-none absolute -inset-6 md:inset-y-0 md:left-[24%] md:right-[-4%] z-0 will-change-transform"
      >
        <Image
          src="/images/hero-abstract-3d.webp"
          alt="Full-bleed dark studio composition with subtle electric lime highlights"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 78vw"
          className="object-cover object-center opacity-88"
        />
      </div>

      {/* Camera-space WebGL motes */}
      {enableAtmosphere && <HeroAtmosphere />}

      {/* Subtle architectural spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(48%_52%_at_72%_44%,rgba(197,243,107,0.075),transparent_72%)]"
      />

      {/* Directional obsidian scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] bg-[linear-gradient(0deg,#101110_0%,rgba(16,17,16,0.94)_46%,rgba(16,17,16,0.58)_74%,rgba(16,17,16,0.22)_100%)] md:bg-[linear-gradient(90deg,#101110_0%,#101110_22%,rgba(16,17,16,0.78)_40%,rgba(16,17,16,0.25)_64%,transparent_88%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-32 bg-[linear-gradient(180deg,#101110_0%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-44 bg-[linear-gradient(0deg,#101110_0%,transparent_100%)]"
      />

      {/* Pointer survey grid */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4] hidden [--mx:68%] [--my:45%] md:block"
      >
        <div className="absolute inset-0 bg-[radial-gradient(500px_circle_at_var(--mx)_var(--my),rgba(197,243,107,0.085),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(245,245,239,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,245,239,0.06)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(290px_circle_at_var(--mx)_var(--my),#000,transparent_75%)]" />
      </div>

      {/* Top architectural index strip */}
      <div className="hero-meta-bar relative z-10 mx-auto w-full max-w-[1400px] px-4 pt-3 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#999D97]">
          <div className="flex items-center gap-3 text-[#F5F5EF]">
            <span className="size-1.5 rounded-full bg-[#C5F36B]" />
            <span>[00] Valence Creative Engineering</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <span>Digital Flagships</span>
            <span>Interactive Systems</span>
            <span className="text-[#C5F36B]">{SITE_CONFIG.availability}</span>
          </div>
        </div>
      </div>

      {/* Asymmetric bottom editorial lockup */}
      <div
        ref={copyLayerRef}
        className="relative z-10 mx-auto w-full max-w-[1400px] px-4 pt-12 pb-12 sm:px-6 md:pt-16 md:pb-14 lg:px-10 will-change-transform"
      >
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-12">
          <div>
            <h1 className="font-display text-[clamp(2.8rem,6.5vw,6.35rem)] font-bold leading-[0.93] tracking-[-0.038em] text-[#F5F5EF]">
              {HEADLINE_LINES.map((line, index) => (
                <span key={index} className="block overflow-hidden py-1">
                  <span className="hero-line-inner block">
                    {line.text}
                    <span className="text-[#C5F36B]">{line.accent}</span>
                    {line.suffix}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <div className="hero-dossier border-t border-white/15 pt-5 lg:pb-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C5F36B]">
              Studio Thesis
            </p>
            <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-[#F5F5EF]/85">
              We design and develop high-performance websites and digital products that turn ambitious ideas into meaningful online experiences.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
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
      </div>

      {/* Bottom studio index footer bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#101110]/78 py-3.5 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999D97] sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {SITE_CONFIG.tickerKeywords.map((word, idx) => (
              <span key={word} className="inline-flex items-center gap-4 sm:gap-6">
                <span>{word}</span>
                {idx < SITE_CONFIG.tickerKeywords.length - 1 && (
                  <span className="size-1 rounded-full bg-[#C5F36B]/70" />
                )}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTo("about")}
            className="hidden cursor-pointer items-center gap-2 text-[#C5F36B] transition-opacity hover:opacity-80 md:inline-flex"
          >
            <span>Scroll to explore</span>
            <span className="h-3 w-px bg-[#C5F36B]" />
          </button>
        </div>
      </div>
    </section>
  );
}

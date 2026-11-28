"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUp, Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { BrandLogo } from "@/components/ui/brand-logo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setProgress(v);
  });

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        ".footer-reveal",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    },
    { scope: footerRef }
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - progress * circumference;

  return (
    <footer
      ref={footerRef}
      className="relative border-t border-white/10 bg-[#0c0d0c] pt-16 pb-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5F36B]/30 to-transparent"
      />
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.8fr_0.9fr]">
          <div className="footer-reveal">
            <BrandLogo />
            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-[#999D97]">
              Design-led web engineering studio crafting fast, expressive websites and scalable digital products.
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-[#141614] px-4 py-2 text-xs font-medium text-[#F5F5EF] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#C5F36B] hover:text-[#C5F36B] active:scale-[0.97]"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-[#C5F36B]" />
                  <span className="text-[#C5F36B]">Email copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5 text-[#999D97]" />
                  <span>{SITE_CONFIG.email}</span>
                </>
              )}
            </button>
          </div>

          <div className="footer-reveal">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#999D97]">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#F5F5EF]/80 transition-colors hover:text-[#C5F36B]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-reveal">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#999D97]">
              Services
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.footerServices.map((srv) => (
                <li key={srv.href}>
                  <Link
                    href={srv.href}
                    className="text-[#F5F5EF]/80 transition-colors hover:text-[#C5F36B]"
                  >
                    {srv.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-reveal flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#999D97]">
                Connect
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SITE_CONFIG.socials.map((soc) => (
                  <li key={soc.label}>
                    <a
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#F5F5EF]/80 transition-colors hover:text-[#C5F36B]"
                    >
                      {soc.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Back to top"
                onClick={scrollToTop}
                className="group relative grid size-14 cursor-pointer place-items-center rounded-full bg-[#151715] text-[#F5F5EF] transition-transform duration-300 hover:-translate-y-1 hover:text-[#C5F36B]"
              >
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 -rotate-90"
                  viewBox="0 0 56 56"
                >
                  <circle
                    cx="28"
                    cy="28"
                    r={radius}
                    fill="none"
                    stroke="rgba(245,245,239,0.12)"
                    strokeWidth="2"
                  />
                  <circle
                    cx="28"
                    cy="28"
                    r={radius}
                    fill="none"
                    stroke="#C5F36B"
                    strokeWidth="2"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                  />
                </svg>
                <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </button>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#999D97]">
                Back to top
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#999D97] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Built with Next.js, GSAP, Three.js &amp; Flick UI
          </p>
        </div>
      </div>
    </footer>
  );
}

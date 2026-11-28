"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import gsap from "gsap";
import { SITE_CONFIG } from "@/config/site";
import { BrandLogo } from "@/components/ui/brand-logo";
import { MagneticWrapper } from "@/components/animations/magnetic-wrapper";

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileOverlayRef = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const isNowScrolled = latest > 36;
    setScrolled((prev) => (prev === isNowScrolled ? prev : isNowScrolled));
  });

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen || !mobileOverlayRef.current) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mobile-nav-item",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.05,
          ease: "power3.out",
        }
      );
    }, mobileOverlayRef);

    return () => ctx.revert();
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-4"
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <nav
            aria-label="Primary Navigation"
            className={`relative flex h-16 items-center justify-between gap-4 rounded-full px-4 sm:px-6 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              scrolled || pathname !== "/"
                ? "border border-white/12 bg-[#121412]/88 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(245,245,239,0.08)] backdrop-blur-xl"
                : "border border-transparent bg-transparent"
            }`}
          >
            <Link
              href="/"
              className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5F36B]"
            >
              <BrandLogo />
            </Link>

            <ul className="hidden items-center gap-5 xl:gap-6 lg:flex">
              {SITE_CONFIG.navLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative py-1 text-sm font-medium transition-colors whitespace-nowrap ${
                        active
                          ? "text-[#C5F36B]"
                          : "text-[#F5F5EF]/80 hover:text-[#F5F5EF]"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#C5F36B] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-3">
              <div className="hidden 2xl:flex items-center gap-2 rounded-full border border-white/10 bg-[#171917]/80 px-3 py-1.5 text-xs text-[#999D97]">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#C5F36B] opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#C5F36B]" />
                </span>
                <span className="whitespace-nowrap">{SITE_CONFIG.availability}</span>
              </div>

              <MagneticWrapper className="hidden sm:inline-block">
                <Link
                  href="/contact"
                  className="group inline-flex h-10 items-center gap-2 rounded-full bg-[#C5F36B] px-5 text-sm font-semibold text-[#101110] transition-all duration-300 hover:bg-[#F5F5EF] active:scale-[0.98] whitespace-nowrap"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </MagneticWrapper>

              <button
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-[#171917]/85 text-[#F5F5EF] transition-all duration-200 hover:border-[#C5F36B] hover:text-[#C5F36B] active:scale-[0.95] lg:hidden"
              >
                {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {menuOpen && (
        <div
          ref={mobileOverlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#101110]/98 px-6 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
        >
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#999D97]">
              Navigation
            </p>
            <ul className="flex flex-col divide-y divide-white/10">
              {SITE_CONFIG.navLinks.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="mobile-nav-item">
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between py-3.5 font-display text-2xl font-semibold tracking-tight transition-colors ${
                        active ? "text-[#C5F36B]" : "text-[#F5F5EF] hover:text-[#C5F36B]"
                      }`}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[#C5F36B]">
                          0{idx + 1}
                        </span>
                        {item.label}
                      </span>
                      <ArrowUpRight className="size-5 text-[#999D97]" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mobile-nav-item mt-6 flex flex-col gap-4 border-t border-white/10 pt-6">
            <div className="flex items-center gap-2 text-sm text-[#999D97]">
              <span className="size-2 rounded-full bg-[#C5F36B]" />
              <span>{SITE_CONFIG.availability}</span>
            </div>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C5F36B] text-sm font-semibold text-[#101110]"
            >
              Let&apos;s Talk
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

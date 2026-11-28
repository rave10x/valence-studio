"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const TABS = [
  { id: "overview", label: "Overview", path: "/services" },
  { id: "architecture", label: "Architecture", path: "/process" },
  { id: "work", label: "Showcase", path: "/work" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function BrowserMockup({ images = [] }: { images?: string[] }) {
  const [tab, setTab] = useState<TabId>("overview");
  const current = TABS.find((item) => item.id === tab) ?? TABS[0];

  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/12 bg-[#141614] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.85)]">
      <div className="flex items-end gap-1 border-b border-white/10 bg-[#101110] px-4 pt-3">
        <div className="mr-3 mb-3 flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-[#C5F36B]" />
        </div>
        {TABS.map((item) => (
          <button
            className={`relative cursor-pointer rounded-t-xl px-4 py-2 font-mono text-xs transition-colors ${
              tab === item.id
                ? "text-[#F5F5EF]"
                : "text-[#999D97] hover:text-[#F5F5EF]"
            }`}
            key={item.id}
            onClick={() => setTab(item.id)}
            type="button"
          >
            {tab === item.id && (
              <motion.span
                className="absolute inset-0 rounded-t-xl border-x border-t border-white/10 bg-[#171917]"
                layoutId="valence-browser-tab"
                transition={{ damping: 32, stiffness: 420, type: "spring" }}
              />
            )}
            <span className="relative">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="relative flex items-center gap-3 border-b border-white/10 bg-[#171917] px-4 py-2.5">
        <div className="flex h-7 flex-1 items-center overflow-hidden rounded-full border border-white/10 bg-[#101110] px-3 font-mono text-xs text-[#999D97]">
          <span className="mr-0.5 text-[#C5F36B]">https://valencestudio.dev</span>
          <AnimatePresence mode="popLayout">
            <motion.span
              animate={{ opacity: 1, y: 0 }}
              className="text-[#F5F5EF]"
              exit={{ opacity: 0, y: -8 }}
              initial={{ opacity: 0, y: 8 }}
              key={current.path}
            >
              {current.path}
            </motion.span>
          </AnimatePresence>
        </div>
        <motion.span
          animate={{ scaleX: [0, 0.7, 1], opacity: [1, 1, 0] }}
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[#C5F36B]"
          key={tab}
          transition={{ duration: 0.7, times: [0, 0.6, 1] }}
        />
      </div>

      <div className="relative h-[22rem] overflow-hidden bg-[#101110] sm:h-[24rem]">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="absolute inset-0 p-6 sm:p-8"
            exit={{ opacity: 0, y: -14 }}
            initial={{ opacity: 0, y: 14 }}
            key={tab}
            transition={{ duration: 0.35 }}
          >
            {tab === "overview" && (
              <div className="grid h-full items-center gap-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-xs tracking-wider text-[#C5F36B] uppercase">
                    Production Engineering
                  </p>
                  <h3 className="mt-2 font-display text-3xl leading-tight font-bold tracking-tight text-[#F5F5EF]">
                    Architecture built to ship fast
                  </h3>
                  <p className="mt-3 text-sm text-[#999D97]">
                    Clean App Router SSR, modular TypeScript primitives, and calibrated GSAP timelines.
                  </p>
                  <button
                    className="mt-5 cursor-pointer rounded-full bg-[#C5F36B] px-5 py-2 text-xs font-semibold text-[#101110]"
                    onClick={() => setTab("architecture")}
                    type="button"
                  >
                    Inspect Architecture
                  </button>
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
                  {images[0] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      alt=""
                      className="size-full object-cover"
                      draggable={false}
                      loading="lazy"
                      src={images[0]}
                    />
                  )}
                </div>
              </div>
            )}
            {tab === "architecture" && (
              <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { tag: "01 / SSR", title: "Next.js 16", desc: "Server-first rendering & dynamic code splitting." },
                  { tag: "02 / Motion", title: "GSAP + Motion", desc: "GPU-composited scroll & micro-physics." },
                  { tag: "03 / 3D", title: "Three.js R3F", desc: "Lazy WebGL scenes with clean mobile fallbacks." },
                ].map((item) => (
                  <div
                    key={item.tag}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#171917] p-5"
                  >
                    <span className="font-mono text-xs text-[#C5F36B]">{item.tag}</span>
                    <div>
                      <p className="font-display text-xl font-bold text-[#F5F5EF]">
                        {item.title}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#999D97]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {tab === "work" && (
              <div className="grid h-full grid-cols-2 gap-4">
                {[1, 2].map((slot) => (
                  <div
                    className="relative overflow-hidden rounded-2xl border border-white/10"
                    key={slot}
                  >
                    {images[slot] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        alt=""
                        className="size-full object-cover"
                        draggable={false}
                        loading="lazy"
                        src={images[slot]}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

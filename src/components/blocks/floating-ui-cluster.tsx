"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const W = 760;
const H = 460;

interface ClusterProps {
  images?: string[];
}

const Layer = ({
  children,
  className = "",
  delay = 0,
  depth,
  mx,
  my,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  depth: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
}) => {
  const x = useTransform(mx, (value) => value * depth * 34);
  const y = useTransform(my, (value) => value * depth * 26);
  return (
    <motion.div className={`absolute ${className}`} style={{ x, y }}>
      <motion.div
        animate={{ y: [0, -8 - depth * 5, 0] }}
        transition={{
          delay,
          duration: 5 + depth * 2,
          ease: "easeInOut",
          repeat: Number.POSITIVE_INFINITY,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default function FloatingUiCluster({ images = [] }: ClusterProps) {
  const reduceMotion = useReducedMotion();
  const holder = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [focus, setFocus] = useState(true);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { damping: 24, stiffness: 90 });
  const my = useSpring(rawY, { damping: 24, stiffness: 90 });

  useEffect(() => {
    const node = holder.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) =>
      setScale(Math.min(1, entry.contentRect.width / W))
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => setFocus((value) => !value), 2600);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section className="overflow-hidden border-t border-white/10 bg-[#121412] px-4 py-20 text-[#F5F5EF] sm:px-6 lg:px-10">
      <div className="mx-auto mb-6 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-[#C5F36B] uppercase">
          Studio Architecture
        </p>
        <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.05] font-bold tracking-[-0.03em]">
          Design systems meet live engineering
        </h2>
      </div>

      <div
        className="mx-auto w-full max-w-[760px]"
        onPointerLeave={() => {
          rawX.set(0);
          rawY.set(0);
        }}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          rawX.set((event.clientX - rect.left) / rect.width - 0.5);
          rawY.set((event.clientY - rect.top) / rect.height - 0.5);
        }}
        ref={holder}
        style={{ height: H * scale }}
      >
        <div
          className="relative origin-top-left"
          style={{ height: H, transform: `scale(${scale})`, width: W }}
        >
          <Layer className="top-[60px] left-[245px] z-10" depth={0.3} mx={mx} my={my}>
            <div className="h-[330px] w-[270px] overflow-hidden rounded-[28px] border border-white/12 bg-[#171917] p-2 shadow-[0_40px_70px_-30px_rgb(0_0_0/0.85)]">
              {images[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt=""
                  className="size-full rounded-[20px] object-cover"
                  draggable={false}
                  src={images[0]}
                />
              ) : (
                <div className="size-full rounded-[20px] bg-[#1b1f1b]" />
              )}
            </div>
          </Layer>

          <Layer className="top-[36px] left-[32px] z-20" delay={0.4} depth={0.8} mx={mx} my={my}>
            <div className="w-[220px] rounded-2xl border border-white/12 bg-[#171917]/95 p-4 shadow-2xl backdrop-blur">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#999D97]">
                Runtime Frame Rate
              </p>
              <p className="mt-1 font-display text-2xl font-bold tracking-tight text-[#C5F36B] tabular-nums">
                60 FPS
              </p>
              <svg className="mt-2 h-11 w-full" fill="none" viewBox="0 0 180 48">
                <motion.path
                  animate={{ pathLength: 1 }}
                  d="M0 40 C20 38 30 24 50 28 S80 10 100 18 S140 30 160 8 L180 4"
                  initial={{ pathLength: 0 }}
                  stroke="#C5F36B"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  transition={{ duration: 1.6, ease: "easeOut" }}
                />
              </svg>
            </div>
          </Layer>

          <Layer className="top-[225px] left-[16px] z-30" delay={0.9} depth={1} mx={mx} my={my}>
            <div className="flex w-[220px] items-center gap-3 rounded-2xl border border-white/12 bg-[#101110] p-3.5 shadow-2xl">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#C5F36B] font-mono text-xs font-bold text-[#101110]">
                CWV
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[#F5F5EF]">
                  Zero CLS Layout
                </p>
                <p className="truncate font-mono text-[11px] text-[#999D97]">
                  Target &lt; 0.01
                </p>
              </div>
            </div>
          </Layer>

          <Layer className="top-[54px] right-[26px] z-20" delay={0.2} depth={0.7} mx={mx} my={my}>
            <div className="flex w-[235px] items-start gap-3 rounded-2xl border border-white/12 bg-[#171917]/95 p-4 shadow-2xl backdrop-blur">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#C5F36B]/15 text-[#C5F36B]">
                <svg
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 12l5 5L21 6" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-semibold text-[#F5F5EF]">
                  Type-Safe Tokens
                </p>
                <p className="text-xs text-[#999D97]">Next.js 16 + Tailwind v4</p>
              </div>
            </div>
          </Layer>

          <Layer className="top-[210px] right-[12px] z-30" delay={1.2} depth={0.9} mx={mx} my={my}>
            <div className="w-[210px] rounded-2xl border border-white/12 bg-[#101110] p-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#F5F5EF]">Reduced Motion</p>
                <motion.span
                  animate={{ backgroundColor: focus ? "#C5F36B" : "#2b2f2b" }}
                  className="flex h-6 w-11 items-center rounded-full p-0.5"
                >
                  <motion.span
                    animate={{ x: focus ? 20 : 0 }}
                    className="size-5 rounded-full bg-[#101110]"
                    transition={{ damping: 22, stiffness: 420, type: "spring" }}
                  />
                </motion.span>
              </div>
              <p className="mt-2 font-mono text-[11px] text-[#999D97]">
                {focus ? "Adaptive fallback active" : "Full motion timeline"}
              </p>
            </div>
          </Layer>
        </div>
      </div>
    </section>
  );
}

"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const DEFAULT_WORDS = ["Complex", "Ambitious", "Scalable"];
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=";

const useScramble = (target: string, enabled: boolean) => {
  const [text, setText] = useState(target);
  const frame = useRef(0);
  useEffect(() => {
    if (!enabled) return;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 700);
      const resolved = Math.floor(progress * target.length);
      setText(
        target
          .split("")
          .map((letter, index) =>
            index < resolved ? letter : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          )
          .join("")
      );
      if (progress < 1) {
        frame.current = requestAnimationFrame(tick);
      }
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [target, enabled]);
  return enabled ? text : target;
};

export default function ScrambleHero({
  eyebrow = "VALENCE // CAPABILITIES",
  headlineTop = "WE TURN",
  words = DEFAULT_WORDS,
  headlineBottom = "IDEAS INTO DIGITAL EXPERIENCES.",
  subtitle = "From high-converting websites to powerful digital products, we design and engineer experiences that help businesses move forward.",
  images = [],
}: {
  eyebrow?: string;
  headlineTop?: string;
  words?: string[];
  headlineBottom?: string;
  subtitle?: string;
  images?: string[];
}) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const word = useScramble(words[index] ?? words[0], !reduceMotion);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % words.length),
      2800
    );
    return () => clearInterval(timer);
  }, [paused, reduceMotion, words.length]);

  return (
    <section
      className="relative overflow-hidden bg-[#101110] pt-10 pb-20 text-[#F5F5EF] sm:pb-24"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-10">
        <div>
          <p className="font-mono text-xs tracking-[0.18em] text-[#C5F36B] uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,4.8vw,4.6rem)] leading-[0.98] font-bold tracking-[-0.035em]">
            <span className="block">{headlineTop}</span>
            <span aria-hidden="true" className="block font-mono text-[#C5F36B] uppercase tabular-nums">
              {word}
            </span>
            <span className="sr-only">{words[index]}</span>
            <span className="block text-[#F5F5EF]">{headlineBottom}</span>
          </h1>
          <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-[#999D97] sm:text-lg">
            {subtitle}
          </p>
          <div className="mt-7 flex gap-2">
            {words.map((item, position) => (
              <button
                aria-label={item}
                className="h-1.5 w-12 cursor-pointer overflow-hidden rounded-full bg-white/15"
                key={item}
                onClick={() => setIndex(position)}
                type="button"
              >
                {position === index && (
                  <motion.span
                    animate={{ width: "100%" }}
                    className="block h-full bg-[#C5F36B]"
                    initial={{ width: "0%" }}
                    key={`${index}-${paused}`}
                    transition={{ duration: paused ? 0 : 2.8, ease: "linear" }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="studio-photo-frame relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#171917]">
          <AnimatePresence initial={false}>
            <motion.div
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              className="absolute inset-0"
              initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
              key={index}
              transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            >
              {images[index] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt=""
                  className="size-full object-cover"
                  draggable={false}
                  src={images[index]}
                />
              ) : (
                <div className="size-full bg-[#171917]" />
              )}
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-none absolute right-4 bottom-4 z-10 rounded-full border border-white/15 bg-[#101110]/78 px-3 py-1 font-mono text-[10px] tabular-nums tracking-[0.18em] text-[#C5F36B] backdrop-blur-md">
            0{index + 1} / 0{Math.max(1, images.length)}
          </div>
        </div>
      </div>
    </section>
  );
}

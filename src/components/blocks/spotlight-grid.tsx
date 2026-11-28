"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";

export interface SpotPhoto {
  alt?: string;
  src?: string;
}

const Grid = ({ photos, color }: { photos: SpotPhoto[]; color: boolean }) => (
  <div className="grid size-full grid-cols-2 gap-3 p-3 sm:grid-cols-4">
    {photos.map((photo, index) => (
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#171917]" key={index}>
        {photo.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            alt={color ? "" : (photo.alt ?? "")}
            className="size-full object-cover"
            draggable={false}
            loading="lazy"
            src={photo.src}
          />
        ) : (
          <div className="size-full bg-[#1b1e1b]" />
        )}
      </div>
    ))}
  </div>
);

export default function SpotlightGrid({
  photos,
  heading = "Visual Craft Under Scrutiny",
  subheading = "Move your pointer across the studio index.",
}: {
  photos?: SpotPhoto[];
  heading?: string;
  subheading?: string;
}) {
  const items = photos ?? Array.from({ length: 8 }, () => ({}));
  const reduceMotion = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const rawX = useMotionValue(240);
  const rawY = useMotionValue(160);
  const x = useSpring(rawX, { damping: 30, stiffness: 160 });
  const y = useSpring(rawY, { damping: 30, stiffness: 160 });
  const mask = useMotionTemplate`radial-gradient(circle 180px at ${x}px ${y}px, #000 0%, rgb(0 0 0 / 0.92) 48%, transparent 100%)`;

  useEffect(() => {
    if (active || reduceMotion) return;
    const width = stage.current?.clientWidth ?? 600;
    const sweepX = animate(rawX, [width * 0.15, width * 0.85, width * 0.15], {
      duration: 9,
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
    });
    const sweepY = animate(rawY, [90, 260, 90], {
      duration: 6.5,
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
    });
    return () => {
      sweepX.stop();
      sweepY.stop();
    };
  }, [active, rawX, rawY, reduceMotion]);

  return (
    <section className="border-t border-white/10 bg-[#101110] px-4 py-20 text-[#F5F5EF] sm:px-6 lg:px-10">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <h2 className="font-display text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.05] font-bold tracking-[-0.03em]">
          {heading}
        </h2>
        <p className="mt-3 text-sm text-[#999D97] sm:text-base">{subheading}</p>
      </div>
      <div
        className="relative mx-auto h-[26rem] max-w-[1400px] overflow-hidden rounded-3xl border border-white/12 bg-[#141614] sm:h-[24rem]"
        onPointerEnter={() => setActive(true)}
        onPointerLeave={() => setActive(false)}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          rawX.set(event.clientX - rect.left);
          rawY.set(event.clientY - rect.top);
        }}
        ref={stage}
      >
        <div className="absolute inset-0 opacity-40 [filter:grayscale(1)_brightness(0.65)]">
          <Grid color={false} photos={items} />
        </div>
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ maskImage: mask, WebkitMaskImage: mask }}
        >
          <Grid color photos={items} />
        </motion.div>
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute size-[360px] rounded-full border border-[#C5F36B]/45"
          style={{ left: x, marginLeft: -180, marginTop: -180, top: y }}
        />
      </div>
    </section>
  );
}

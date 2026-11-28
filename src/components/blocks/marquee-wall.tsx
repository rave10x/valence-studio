"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion, wrap } from "motion/react";
import { useRef } from "react";

export interface WallPhoto {
  alt?: string;
  src?: string;
  title: string;
}

const Row = ({
  direction,
  offset,
  photos,
  speed,
}: {
  direction: 1 | -1;
  offset: number;
  photos: WallPhoto[];
  speed: number;
}) => {
  const reduceMotion = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const rate = useRef(1);
  const x = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !track.current) return;
    rate.current += ((paused.current ? 0 : 1) - rate.current) * 0.08;
    const half = track.current.scrollWidth / 2;
    if (half > 0) {
      x.set(wrap(-half, 0, x.get() + direction * speed * rate.current * (delta / 1000)));
    }
  });

  const doubled = [...photos.slice(offset), ...photos.slice(0, offset)];
  return (
    <div
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
    >
      <motion.div className="flex w-max" ref={track} style={{ x }}>
        {[...doubled, ...doubled].map((photo, index) => (
          <figure
            className="group relative mr-4 h-40 w-60 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#171917] sm:h-48 sm:w-72"
            key={`${photo.title}-${index}`}
          >
            {photo.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt={photo.alt ?? photo.title}
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                draggable={false}
                loading="lazy"
                src={photo.src}
              />
            ) : (
              <div className="size-full bg-[#171917]" />
            )}
            <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-[#101110]/90 to-transparent p-3 font-mono text-xs text-[#F5F5EF] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {photo.title}
            </figcaption>
          </figure>
        ))}
      </motion.div>
    </div>
  );
};

export default function MarqueeWall({
  photos,
  eyebrow = "Studio Output",
  heading = "Crafted systems across industries",
}: {
  photos: WallPhoto[];
  eyebrow?: string;
  heading?: string;
}) {
  return (
    <section className="overflow-hidden border-t border-white/10 bg-[#101110] py-20 text-[#F5F5EF]">
      <div className="mx-auto mb-10 max-w-2xl px-6 text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-[#C5F36B] uppercase">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.05] font-bold tracking-[-0.03em]">
          {heading}
        </h2>
      </div>
      <div
        className="flex flex-col gap-4"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
        }}
      >
        <Row direction={-1} offset={0} photos={photos} speed={34} />
        <Row direction={1} offset={2} photos={photos} speed={26} />
      </div>
    </section>
  );
}

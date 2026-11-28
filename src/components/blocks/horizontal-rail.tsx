"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export interface RailCard {
  href?: string;
  image?: string;
  tag?: string;
  text: string;
  title: string;
}

export default function HorizontalRail({
  cards,
  heading = "Featured Case Rail",
}: {
  cards: RailCard[];
  heading?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ offset: ["start start", "end end"], target: ref });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const observer = new ResizeObserver(() =>
      setDistance(Math.max(0, node.scrollWidth - window.innerWidth + 64))
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative border-t border-white/10 bg-[#101110] text-[#F5F5EF]"
      ref={ref}
      style={{ height: `calc(${Math.max(distance, 400)}px + 100svh)` }}
    >
      <div className="sticky top-(--flick-sticky-top,0px) flex h-[calc(100svh-var(--flick-sticky-top,0px))] flex-col justify-center gap-8 overflow-hidden">
        <div className="mx-auto flex w-full max-w-[1400px] items-end justify-between px-4 sm:px-6 lg:px-10">
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.5rem)] leading-none font-bold tracking-[-0.03em]">
            {heading}
          </h2>
          <span className="font-mono text-xs text-[#C5F36B] uppercase tracking-[0.16em]">
            Scroll to pan
          </span>
        </div>

        <motion.div className="flex w-max gap-6 px-4 sm:px-6 lg:px-10" ref={track} style={{ x }}>
          {cards.map((card) => (
            <Link
              href={card.href ?? "/work"}
              key={card.title}
              className="group relative isolate h-[50svh] w-[78vw] shrink-0 overflow-hidden rounded-3xl border border-white/12 bg-[#171917] sm:w-[44vw] lg:w-[34vw]"
            >
              {card.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt={card.title}
                  className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  src={card.image}
                />
              )}
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101110]/90 via-[#101110]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  {card.tag && (
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C5F36B]">
                      {card.tag}
                    </span>
                  )}
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5EF]">
                    {card.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-[#999D97]">{card.text}</p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#C5F36B] text-[#101110] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </Link>
          ))}
        </motion.div>

        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="h-0.5 overflow-hidden rounded-full bg-white/12">
            <motion.div className="h-full bg-[#C5F36B]" style={{ width: bar }} />
          </div>
        </div>
      </div>
    </section>
  );
}

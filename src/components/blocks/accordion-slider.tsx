"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export interface Slide {
  href?: string;
  image?: string;
  text: string;
  title: string;
}

export default function AccordionSlider({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mx-auto w-full max-w-[1400px]">
      <div className="flex h-[34rem] flex-col gap-3 md:flex-row">
        {slides.map((slide, index) => {
          const open = active === index;
          return (
            <motion.div
              animate={{ flexGrow: open ? 5 : 1 }}
              className="group relative isolate min-h-0 min-w-0 basis-0 overflow-hidden rounded-3xl border border-white/12 bg-[#171917] text-left text-[#F5F5EF]"
              initial={false}
              key={slide.title}
              onClick={() => setActive(index)}
              onFocus={() => setActive(index)}
              onPointerEnter={() => setActive(index)}
              transition={{ damping: 34, stiffness: 240, type: "spring" }}
            >
              {slide.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt={slide.title}
                  className="absolute inset-0 -z-20 size-full object-cover"
                  loading="lazy"
                  src={slide.image}
                />
              )}
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101110]/90 via-[#101110]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-bold whitespace-nowrap">
                    {slide.title}
                  </h3>
                  <motion.p
                    animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                    className="overflow-hidden text-sm text-[#999D97]"
                    initial={false}
                    transition={{ duration: 0.3 }}
                  >
                    {slide.text}
                  </motion.p>
                </div>
                {open && slide.href && (
                  <Link
                    href={slide.href}
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-[#C5F36B] text-[#101110] transition-transform hover:scale-105"
                    aria-label={`Open ${slide.title}`}
                  >
                    <ArrowUpRight className="size-4" />
                  </Link>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

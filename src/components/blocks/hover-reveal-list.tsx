"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, useState } from "react";

export interface RevealItem {
  /** Where the row links to. Defaults to an anchor made from the title. */
  href?: string;
  image?: string;
  meta: string;
  title: string;
}

const ITEMS: RevealItem[] = [
  { meta: "Japan", title: "Kyoto" },
  { meta: "France", title: "Paris" },
  { meta: "Turkey", title: "Istanbul" },
  { meta: "United States", title: "New York" },
  { meta: "India", title: "Agra" },
];

const TONES = ["from-zinc-800 to-zinc-950", "from-neutral-800 to-neutral-950"];

/** A list of big titles. Hovering a row shows its photo, which follows the cursor. */
export default function HoverRevealList({
  className = "mx-auto w-full max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10",
  heading = "Where we go",
  headingClassName = "mb-10 font-display text-[clamp(2rem,3.6vw,3.4rem)] leading-none font-bold tracking-[-0.03em] text-[#F5F5EF]",
  items = ITEMS,
  titleClassName = "font-display text-[clamp(1.75rem,3.6vw,3.5rem)] leading-none font-bold tracking-[-0.03em] text-[#F5F5EF]",
}: {
  /** Classes for the section wrapper. */
  className?: string;
  /** Leave empty to hide the heading. */
  heading?: string;
  headingClassName?: string;
  items?: RevealItem[];
  /** Classes for each row title. */
  titleClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { damping: 30, stiffness: 240 });
  const y = useSpring(rawY, { damping: 30, stiffness: 240 });

  return (
    <section className={className}>
      {heading && <h2 className={headingClassName}>{heading}</h2>}
      <div
        className="relative"
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          rawX.set(event.clientX - rect.left - 130);
          rawY.set(event.clientY - rect.top - 160);
        }}
        ref={ref}
      >
        <motion.div
          animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.85 : 1 }}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-10 hidden aspect-[4/5] w-[260px] overflow-hidden rounded-2xl shadow-2xl [@media(hover:hover)]:block"
          style={{ x, y }}
          transition={{ duration: 0.25 }}
        >
          {items.map((item, index) => (
            <div
              className="absolute inset-0 transition-opacity duration-300"
              key={item.title}
              style={{ opacity: active === index ? 1 : 0 }}
            >
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="size-full object-cover" loading="lazy" src={item.image} />
              ) : (
                <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
              )}
            </div>
          ))}
        </motion.div>
        <ul className="border-white/12">
          {items.map((item, index) => (
            <li
              className={`border-t border-white/12 transition-opacity duration-300 last:border-b ${active !== null && active !== index ? "opacity-35" : ""}`}
              key={item.title}
            >
              <Link
                className="group flex items-center justify-between gap-6 py-6 outline-none focus-visible:bg-white/5 md:py-8"
                href={item.href ?? `#${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                onBlur={() => setActive(null)}
                onFocus={() => setActive(index)}
                onPointerEnter={() => setActive(index)}
                onPointerLeave={() => setActive(null)}
              >
                <span className={`${titleClassName} transition-all duration-500 ease-out group-hover:translate-x-4 group-hover:text-[#C5F36B]`}>
                  {item.title}
                </span>
                <span className="flex items-center gap-4">
                  <span className="text-[#999D97] hidden font-mono text-xs uppercase tracking-wider sm:block">{item.meta}</span>
                  {item.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt="" className="size-14 rounded-lg object-cover [@media(hover:hover)]:hidden" loading="lazy" src={item.image} />
                  )}
                  <ArrowUpRightIcon className="size-6 text-[#C5F36B] transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

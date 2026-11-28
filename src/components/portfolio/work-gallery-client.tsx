"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, WORK_CATEGORIES, type WorkCategory } from "@/data/case-studies";

export function WorkGalleryClient() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");

  const filtered =
    activeCategory === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === activeCategory);

  return (
    <section className="py-14 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-8">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {WORK_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? "bg-[#C5F36B] font-semibold text-[#101110]"
                      : "border border-white/12 bg-[#151715] text-[#999D97] hover:border-white/30 hover:text-[#F5F5EF]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs text-[#999D97]">
            Showing {filtered.length} of {CASE_STUDIES.length} demo studies
          </span>
        </div>

        {/* Filtered Editorial Grid */}
        <motion.div layout className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className={`group ${idx % 2 === 1 ? "md:mt-12" : ""}`}
              >
                <Link href={`/work/${project.slug}`} className="block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-[#171917]">
                    <Image
                      src={project.coverImage}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101110]/85 via-transparent to-transparent" />
                    <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                      <span className="rounded-full border border-white/15 bg-[#101110]/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5EF] backdrop-blur">
                        {project.category}
                      </span>
                      <span className="grid size-10 place-items-center rounded-full bg-[#C5F36B] text-[#101110] transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h2 className="font-display text-2xl font-bold text-[#F5F5EF] transition-colors group-hover:text-[#C5F36B] sm:text-3xl">
                      {project.name}
                    </h2>
                    <span className="font-mono text-xs text-[#999D97]">
                      Demo · {project.year}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#999D97]">
                    {project.overview}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-[#151715] px-2.5 py-1 font-mono text-[10px] text-[#999D97]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

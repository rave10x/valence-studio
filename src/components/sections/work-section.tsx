"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import type { ProjectItem } from "@/types";
import { ElasticTabs } from "@/components/ui/elastic-tabs";
import { ProjectModal } from "@/components/portfolio/project-modal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [viewMode, setViewMode] = useState<"grid" | "index">("grid");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeRow, setActiveRow] = useState<number | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const previewX = useSpring(rawX, { damping: 28, stiffness: 240 });
  const previewY = useSpring(rawY, { damping: 28, stiffness: 240 });

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        ".work-card-reveal",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".work-showcase-wrap",
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [viewMode] }
  );

  const handleStartSimilar = (project: ProjectItem) => {
    setSelectedProject(null);
    window.dispatchEvent(
      new CustomEvent("valence:select-service", {
        detail: {
          service: "Custom Web Development",
          note: `Inspired by the ${project.name} (${project.category}) concept.`,
        },
      })
    );
    const contact = document.getElementById("contact");
    if (contact) contact.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#101110] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#171917] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#999D97]">
              <span className="size-1.5 rounded-full bg-[#C5F36B]" />
              <span>Demonstration Concepts</span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#F5F5EF]">
              BUILT TO MAKE AN <span className="text-[#C5F36B]">IMPACT.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <ElasticTabs
              defaultValue="grid"
              onValueChange={(v) => setViewMode(v as "grid" | "index")}
              tabs={[
                { label: "Editorial Grid", value: "grid" },
                { label: "Cursor Index", value: "index" },
              ]}
            />
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5EF]/80 transition-colors hover:text-[#C5F36B]"
            >
              <span>All concepts</span>
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="work-showcase-wrap mt-12">
          {viewMode === "grid" ? (
            <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
              {PROJECTS.map((project, idx) => (
                <article
                  key={project.id}
                  className={`work-card-reveal group ${idx % 2 === 1 ? "md:mt-14" : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    data-cursor="VIEW"
                    className="w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5F36B]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#171917]">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 48vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#101110]/85 via-[#101110]/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90"
                      />

                      <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                        <span className="rounded-full border border-white/15 bg-[#101110]/75 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5EF] backdrop-blur-md">
                          {project.category}
                        </span>
                        <span className="grid size-10 place-items-center rounded-full bg-[#C5F36B] text-[#101110] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-45">
                          <ArrowUpRight className="size-4" />
                        </span>
                      </div>

                      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                        <span className="font-mono text-xs text-[#F5F5EF]/75">
                          Demo Case {project.year}
                        </span>
                        <span className="rounded-full border border-white/15 bg-[#101110]/75 px-3 py-1 font-mono text-[11px] text-[#C5F36B] backdrop-blur-md">
                          Inspect Concept
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F5EF] transition-colors duration-300 group-hover:text-[#C5F36B] sm:text-3xl">
                        {project.name}
                      </h3>
                      <span className="font-mono text-xs text-[#999D97]">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-[#999D97]">
                      {project.shortDescription}
                    </p>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div
              className="relative"
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                rawX.set(e.clientX - rect.left - 150);
                rawY.set(e.clientY - rect.top - 120);
              }}
            >
              <motion.div
                animate={{
                  opacity: activeRow === null ? 0 : 1,
                  scale: activeRow === null ? 0.86 : 1,
                }}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 z-20 hidden aspect-[4/3] w-[300px] overflow-hidden rounded-2xl border border-[#C5F36B]/40 bg-[#171917] shadow-[0_24px_60px_rgba(0,0,0,0.75)] [@media(hover:hover)]:block"
                style={{ x: previewX, y: previewY }}
                transition={{ duration: 0.2 }}
              >
                {PROJECTS.map((project, index) => (
                  <div
                    key={project.id}
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{ opacity: activeRow === index ? 1 : 0 }}
                  >
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="300px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </motion.div>

              <ul className="divide-y divide-white/12 border-y border-white/12">
                {PROJECTS.map((project, index) => (
                  <li
                    key={project.id}
                    className={`transition-opacity duration-300 ${
                      activeRow !== null && activeRow !== index ? "opacity-40" : "opacity-100"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      onPointerEnter={() => setActiveRow(index)}
                      onPointerLeave={() => setActiveRow(null)}
                      onFocus={() => setActiveRow(index)}
                      onBlur={() => setActiveRow(null)}
                      data-cursor="OPEN"
                      className="group flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left outline-none md:py-9"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-8">
                        <span className="font-mono text-xs text-[#C5F36B]">
                          0{index + 1}
                        </span>
                        <span className="font-display text-3xl font-bold tracking-tight text-[#F5F5EF] transition-transform duration-300 group-hover:translate-x-3 group-hover:text-[#C5F36B] sm:text-5xl">
                          {project.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="hidden text-sm text-[#999D97] md:block">
                          {project.category} · {project.year}
                        </span>
                        <span className="grid size-10 place-items-center rounded-full border border-white/15 text-[#F5F5EF] transition-all duration-300 group-hover:border-[#C5F36B] group-hover:bg-[#C5F36B] group-hover:text-[#101110]">
                          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                        </span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={handleStartSimilar}
      />
    </section>
  );
}

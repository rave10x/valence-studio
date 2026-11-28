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
  const [viewMode, setViewMode] = useState<"stage" | "index">("stage");
  const [activeSlide, setActiveSlide] = useState(0);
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
        ".work-stage-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".work-showcase-wrap",
            start: "top 82%",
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
      className="relative bg-[#101110] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5F36B]">
              [01] Demonstration Portfolio
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.7vw,4.3rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F5EF]">
              SELECTED <span className="text-[#C5F36B]">CONCEPTS.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <ElasticTabs
              defaultValue="stage"
              onValueChange={(v) => setViewMode(v as "stage" | "index")}
              tabs={[
                { label: "Split Stage", value: "stage" },
                { label: "Cursor Index", value: "index" },
              ]}
            />
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5EF]/80 transition-colors hover:text-[#C5F36B]"
            >
              <span>Full archive (04)</span>
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="work-showcase-wrap mt-12">
          {viewMode === "stage" ? (
            <div className="work-stage-reveal">
              {/* Desktop: Horizontal Accordion Case Gallery */}
              <div className="hidden h-[560px] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#141614] lg:flex lg:divide-x lg:divide-white/12">
                {PROJECTS.map((project, idx) => {
                  const isOpen = activeSlide === idx;
                  return (
                    <div
                      key={project.id}
                      onMouseEnter={() => setActiveSlide(idx)}
                      onFocus={() => setActiveSlide(idx)}
                      style={{ flexGrow: isOpen ? 3.5 : 0.85 }}
                      className="group relative flex min-w-0 cursor-pointer flex-col justify-between overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
                    >
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 1200px) 50vw, 55vw"
                        className={`object-cover transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                          isOpen
                            ? "scale-100 opacity-100 brightness-95"
                            : "scale-108 opacity-40 grayscale-[45%] brightness-75 group-hover:opacity-60"
                        }`}
                      />

                      <div
                        aria-hidden="true"
                        className={`absolute inset-0 transition-opacity duration-500 ${
                          isOpen
                            ? "bg-gradient-to-t from-[#101110]/95 via-[#101110]/35 to-[#101110]/40"
                            : "bg-gradient-to-t from-[#101110]/90 via-[#101110]/55 to-[#101110]/70"
                        }`}
                      />

                      {/* Top index & action */}
                      <div className="relative z-10 flex items-center justify-between p-6">
                        <span
                          className={`font-mono text-xs tabular-nums tracking-[0.18em] transition-colors ${
                            isOpen ? "text-[#C5F36B]" : "text-[#F5F5EF]/75"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        {isOpen && (
                          <span className="border border-white/20 bg-[#101110]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F5EF] backdrop-blur-md">
                            {project.category}
                          </span>
                        )}
                      </div>

                      {/* Collapsed vertical title */}
                      {!isOpen && (
                        <button
                          type="button"
                          onClick={() => setActiveSlide(idx)}
                          aria-label={`Expand ${project.name}`}
                          className="relative z-10 flex flex-1 items-end justify-center pb-8 text-left focus-visible:outline-none"
                        >
                          <span className="[writing-mode:vertical-rl] rotate-180 font-display text-2xl font-bold tracking-tight text-[#F5F5EF]/80 transition-colors group-hover:text-[#C5F36B]">
                            {project.name}
                          </span>
                        </button>
                      )}

                      {/* Expanded case controls */}
                      {isOpen && (
                        <div className="relative z-10 flex flex-col gap-5 p-7 xl:p-9">
                          <div className="flex flex-wrap items-end justify-between gap-6">
                            <div>
                              <h3 className="font-display text-4xl font-bold tracking-tight text-[#F5F5EF]">
                                {project.name}
                              </h3>
                              <p className="mt-2.5 max-w-[48ch] text-sm leading-relaxed text-[#F5F5EF]/82">
                                {project.shortDescription}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                data-cursor="VIEW"
                                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#C5F36B] px-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#101110] transition-all duration-200 hover:bg-[#F5F5EF] active:scale-[0.97]"
                              >
                                <span>Inspect Preview</span>
                                <ArrowUpRight className="size-3.5" />
                              </button>
                              <Link
                                href={`/work/${project.slug === "makhan-co" ? "makhan" : project.slug}`}
                                className="inline-flex h-10 items-center rounded-full border border-white/25 bg-[#101110]/80 px-4 text-xs font-medium text-[#F5F5EF] backdrop-blur transition-colors hover:border-[#C5F36B] hover:text-[#C5F36B]"
                              >
                                Full Case Study
                              </Link>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 font-mono text-[11px] text-[#999D97]">
                            <div className="flex flex-wrap gap-3">
                              {project.stack.map((tech) => (
                                <span key={tech} className="text-[#F5F5EF]/75">
                                  · {tech}
                                </span>
                              ))}
                            </div>
                            <span className="tabular-nums">Demo Concept · {project.year}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Mobile / Tablet clean vertical editorial cards */}
              <div className="grid gap-8 md:grid-cols-2 lg:hidden">
                {PROJECTS.map((project, idx) => (
                  <article key={project.id} className="group">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="w-full cursor-pointer text-left"
                    >
                      <div className="studio-photo-frame relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#171917]">
                        <Image
                          src={project.image}
                          alt={project.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 48vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C5F36B]">
                            {project.category}
                          </span>
                          <span className="font-mono text-[10px] text-[#F5F5EF]/80 tabular-nums">
                            0{idx + 1}
                          </span>
                        </div>
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-bold text-[#F5F5EF]">
                        {project.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#999D97]">
                        {project.shortDescription}
                      </p>
                    </button>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div
              className="relative border-y border-white/12"
              onMouseLeave={() => setActiveRow(null)}
              onMouseMove={(e) => {
                rawX.set(e.clientX + 28);
                rawY.set(e.clientY - 110);
              }}
            >
              {PROJECTS.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => setActiveRow(idx)}
                  onFocus={() => setActiveRow(idx)}
                  onClick={() => setSelectedProject(project)}
                  data-cursor="OPEN"
                  className="group flex w-full cursor-pointer flex-col justify-between gap-4 border-b border-white/10 py-7 text-left transition-all duration-300 last:border-b-0 hover:bg-[#151715] hover:px-4 md:flex-row md:items-center"
                >
                  <div className="flex items-baseline gap-6">
                    <span className="font-mono text-xs tabular-nums text-[#C5F36B]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-3xl font-bold tracking-tight text-[#F5F5EF] transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl">
                      {project.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-6">
                    <span className="font-mono text-xs uppercase tracking-[0.15em] text-[#999D97]">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#999D97]">
                      Demo {project.year}
                    </span>
                    <span className="grid size-9 place-items-center rounded-full border border-white/15 text-[#F5F5EF] transition-colors group-hover:border-[#C5F36B] group-hover:bg-[#C5F36B] group-hover:text-[#101110]">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </button>
              ))}

              {activeRow !== null && PROJECTS[activeRow] && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none fixed top-0 left-0 z-40 hidden h-56 w-72 overflow-hidden rounded-2xl border border-white/20 bg-[#171917] shadow-[0_28px_70px_rgba(0,0,0,0.65)] lg:block"
                  style={{ x: previewX, y: previewY }}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <Image
                    src={PROJECTS[activeRow].image}
                    alt={PROJECTS[activeRow].alt}
                    fill
                    sizes="288px"
                    className="object-cover"
                  />
                </motion.div>
              )}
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

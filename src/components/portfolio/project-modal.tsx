"use client";

import Image from "next/image";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/types";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartSimilar: (project: ProjectItem) => void;
}

export function ProjectModal({ project, onClose, onStartSimilar }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} case study preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#141614] p-5 shadow-[0_40px_100px_rgba(0,0,0,0.8)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#C5F36B]/40 bg-[#C5F36B]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C5F36B]">
                    Demo Concept
                  </span>
                  <span className="font-mono text-xs text-[#999D97]">
                    {project.category} · {project.year}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5EF] sm:text-4xl">
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close project modal"
                onClick={onClose}
                className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-white/15 bg-[#1B1E1B] text-[#F5F5EF] transition-colors hover:border-[#C5F36B] hover:text-[#C5F36B]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 860px"
                className="object-cover"
              />
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#101110]/70 p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#999D97]">
                  The Challenge
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F5EF]/90">
                  {project.challenge}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#101110]/70 p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C5F36B]">
                  Our Approach
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F5EF]/90">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {project.demoMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-white/10 bg-[#171917] px-4 py-3.5"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#999D97]">
                    {m.label}
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-[#F5F5EF]">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/12 bg-[#101110] px-3 py-1 font-mono text-xs text-[#999D97]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onStartSimilar(project)}
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C5F36B] px-6 text-sm font-semibold text-[#101110] transition-colors hover:bg-[#F5F5EF] whitespace-nowrap"
              >
                <span>Build Something Similar</span>
                <ArrowUpRight className="size-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

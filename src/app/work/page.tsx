import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Selected Work & Studio Concepts",
  description:
    "Demonstration portfolio concepts across commerce, hospitality, SaaS telemetry, and global logistics.",
};

export default function WorkPage() {
  return (
    <div className="bg-[#101110] pt-32 pb-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#171917] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#999D97]">
            <span className="size-1.5 rounded-full bg-[#C5F36B]" />
            <span>Studio Concepts · Demonstration Archive</span>
          </div>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1] tracking-[-0.035em] text-[#F5F5EF]">
            SELECTED WORK &amp;{" "}
            <span className="text-[#C5F36B]">CONCEPT STUDIES.</span>
          </h1>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#999D97] sm:text-lg">
            Four focused digital product and brand concepts demonstrating our art direction, motion systems, and frontend architecture.
          </p>
        </div>

        <div className="mt-16 space-y-12">
          {PROJECTS.map((project, index) => (
            <article
              key={project.id}
              className="grid gap-8 rounded-3xl border border-white/10 bg-[#151715] p-6 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
                    0{index + 1} · {project.category}
                  </span>
                  <span className="font-mono text-xs text-[#999D97]">{project.year}</span>
                </div>

                <h2 className="mt-3 font-display text-3xl font-bold text-[#F5F5EF] sm:text-4xl">
                  {project.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#999D97] sm:text-base">
                  {project.shortDescription}
                </p>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                  <p className="text-[#F5F5EF]/85">
                    <strong className="text-[#F5F5EF]">Challenge:</strong> {project.challenge}
                  </p>
                  <p className="text-[#F5F5EF]/85">
                    <strong className="text-[#C5F36B]">Solution:</strong> {project.solution}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/12 bg-[#101110] px-3 py-1 font-mono text-xs text-[#999D97]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-[#C5F36B] px-6 text-sm font-semibold text-[#101110] transition-colors hover:bg-[#F5F5EF]"
                >
                  <span>Start a Similar Project</span>
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

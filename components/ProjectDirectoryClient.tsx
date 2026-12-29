"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectCaseStudy, ProjectStatus } from "@/data/projects";

const STATUS_FILTERS: Array<"All" | ProjectStatus> = [
  "All",
  "Research Engine",
  "Prototype",
  "Ongoing Development",
  "Architecture & Specification",
];

export function ProjectDirectoryClient({ projects }: { projects: ProjectCaseStudy[] }) {
  const [selectedStatus, setSelectedStatus] = useState<"All" | ProjectStatus>("All");

  const filtered =
    selectedStatus === "All"
      ? projects
      : projects.filter((p) => p.status === selectedStatus);

  return (
    <div className="space-y-10">
      <div
        role="group"
        aria-label="Filter projects by status"
        className="flex flex-wrap gap-2"
      >
        {STATUS_FILTERS.map((status) => {
          const active = selectedStatus === status;
          return (
            <button
              key={status}
              type="button"
              onClick={() => setSelectedStatus(status)}
              aria-pressed={active}
              className={`rounded-full px-4 py-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] transition-colors ${
                active
                  ? "bg-[#E9E6DF] text-[#08090B]"
                  : "border border-[#E9E6DF]/20 bg-[#15171B] text-[#E9E6DF]/75 hover:border-[#E9E6DF]/45 hover:text-[#E9E6DF]"
              }`}
            >
              {status}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-[#E9E6DF]/14 bg-[#15171B] p-6 md:p-8 transition-colors hover:border-[#A8B5A0]/55"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#A8B5A0]/35 bg-[#08090B]/60 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[#A8B5A0]">
                  {project.status}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#E9E6DF]/50">
                  {project.category} · {project.year}
                </span>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl tracking-tight text-[#E9E6DF] group-hover:text-[#A8B5A0] transition-colors">
                  {project.name}
                </h2>
                <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-[#E9E6DF]/60">
                  {project.tagline}
                </p>
              </div>

              <p className="text-sm text-[#E9E6DF]/78 leading-relaxed">
                {project.summary}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E9E6DF]/10 flex items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-[#08090B] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#E9E6DF]/65"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#E9E6DF] shrink-0">
                Case Study <ArrowUpRight className="h-3.5 w-3.5 text-[#A8B5A0]" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import { ProjectDirectoryClient } from "@/components/ProjectDirectoryClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering case studies across causal AI, fraud risk modeling, hybrid RAG, trust-first commerce, clinical workflows, and offline-first disaster systems.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="flex-1 pt-28 pb-24 px-[clamp(20px,3vw,44px)]">
      <div className="mx-auto max-w-6xl space-y-12">
        <header className="space-y-4 max-w-3xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
            Project Directory · 06 Systems
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#E9E6DF]">
            Selected Engineering Work
          </h1>
          <p className="text-base md:text-lg text-[#E9E6DF]/75 leading-relaxed">
            Each case study documents problem framing, system architecture, trade-offs, honest evaluation scope, and known limitations—explicitly distinguishing research engines, prototypes, ongoing builds, and specifications.
          </p>
        </header>

        <ProjectDirectoryClient projects={PROJECTS} />
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.name} — ${project.tagline}`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <main id="main-content" className="flex-1 pt-28 pb-24 px-[clamp(20px,3vw,44px)]">
      <article className="mx-auto max-w-4xl space-y-14">
        {/* Back link */}
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#E9E6DF]/65 hover:text-[#E9E6DF] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Projects
          </Link>
        </div>

        {/* Hero Header */}
        <header className="space-y-6 border-b border-[#E9E6DF]/14 pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#A8B5A0]/40 bg-[#15171B] px-3.5 py-1 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#A8B5A0]">
              {project.status}
            </span>
            <span className="font-[family-name:var(--font-mono)] text-xs text-[#E9E6DF]/55">
              {project.category} · {project.year}
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5.5vw,4.25rem)] font-medium leading-[1.0] tracking-[-0.03em] text-[#E9E6DF]">
            {project.name}
          </h1>
          <p className="font-[family-name:var(--font-display)] text-xl md:text-2xl text-[#A8B5A0]">
            {project.tagline}
          </p>
          <p className="text-base md:text-lg text-[#E9E6DF]/80 leading-relaxed">
            {project.summary}
          </p>

          <dl className="grid gap-4 pt-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E9E6DF]/12 bg-[#15171B] p-4">
              <dt className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#E9E6DF]/50">
                Role
              </dt>
              <dd className="mt-1 text-sm text-[#E9E6DF]">{project.role}</dd>
            </div>
            <div className="rounded-xl border border-[#E9E6DF]/12 bg-[#15171B] p-4">
              <dt className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#E9E6DF]/50">
                Core Technologies
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-[#08090B] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#E9E6DF]/80"
                  >
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </header>

        {/* Problem & Solution */}
        <section className="grid gap-8 md:grid-cols-2">
          <div className="space-y-3">
            <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
              01 / Problem
            </h2>
            <p className="text-sm md:text-base text-[#E9E6DF]/80 leading-relaxed">
              {project.problem}
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
              02 / Solution
            </h2>
            <p className="text-sm md:text-base text-[#E9E6DF]/80 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Architecture */}
        <section className="space-y-5 border-t border-[#E9E6DF]/14 pt-10">
          <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
            03 / System Architecture
          </h2>
          <p className="text-sm md:text-base text-[#E9E6DF]/80 leading-relaxed">
            {project.architecture.overview}
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {project.architecture.layers.map((layer) => (
              <div
                key={layer.name}
                className="rounded-xl border border-[#E9E6DF]/14 bg-[#15171B] p-5 space-y-2"
              >
                <h3 className="font-[family-name:var(--font-display)] text-lg text-[#E9E6DF]">
                  {layer.name}
                </h3>
                <p className="text-xs md:text-sm text-[#E9E6DF]/72 leading-relaxed">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Personal Contributions & Engineering Decisions */}
        <section className="grid gap-10 border-t border-[#E9E6DF]/14 pt-10 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
              04 / Personal Contributions
            </h2>
            <ul className="space-y-2.5 text-sm text-[#E9E6DF]/80 leading-relaxed list-disc pl-5 marker:text-[#A8B5A0]">
              {project.personalContributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
              05 / Key Engineering Decisions
            </h2>
            <div className="space-y-4">
              {project.engineeringDecisions.map((dec) => (
                <div key={dec.title} className="rounded-xl border border-[#E9E6DF]/12 bg-[#15171B] p-4 space-y-1">
                  <h3 className="font-[family-name:var(--font-display)] text-base text-[#E9E6DF]">
                    {dec.title}
                  </h3>
                  <p className="text-xs md:text-sm text-[#E9E6DF]/72 leading-relaxed">
                    {dec.rationale}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Challenges, Evaluation & Limitations */}
        <section className="space-y-8 border-t border-[#E9E6DF]/14 pt-10">
          <div className="space-y-3">
            <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
              06 / Engineering Challenges
            </h2>
            <ul className="space-y-2 text-sm md:text-base text-[#E9E6DF]/80 leading-relaxed list-disc pl-5 marker:text-[#A8B5A0]">
              {project.challenges.map((ch) => (
                <li key={ch}>{ch}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#A8B5A0]/30 bg-[#15171B] p-6 space-y-3">
            <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
              07 / Evaluation &amp; Scope Verification
            </h2>
            <p className="text-sm font-medium text-[#E9E6DF]">{project.evaluation.note}</p>
            <ul className="space-y-2 text-sm text-[#E9E6DF]/78 leading-relaxed list-disc pl-5 marker:text-[#A8B5A0]">
              {project.evaluation.findings.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
              08 / Known Limitations
            </h2>
            <ul className="space-y-2 text-sm md:text-base text-[#E9E6DF]/75 leading-relaxed list-disc pl-5 marker:text-[#E9E6DF]/40">
              {project.limitations.map((lim) => (
                <li key={lim}>{lim}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Relevant Links */}
        {project.links.length > 0 && (
          <section className="space-y-4 border-t border-[#E9E6DF]/14 pt-8">
            <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
              09 / Relevant Links
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.links.map((lnk) =>
                lnk.external ? (
                  <a
                    key={lnk.href}
                    href={lnk.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#E9E6DF]/25 bg-[#15171B] px-5 py-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#E9E6DF] hover:border-[#A8B5A0] transition-colors"
                  >
                    {lnk.label} <ArrowUpRight className="h-3.5 w-3.5 text-[#A8B5A0]" />
                  </a>
                ) : (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E9E6DF]/25 bg-[#15171B] px-5 py-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#E9E6DF] hover:border-[#A8B5A0] transition-colors"
                  >
                    {lnk.label} <ArrowRight className="h-3.5 w-3.5 text-[#A8B5A0]" />
                  </Link>
                )
              )}
            </div>
          </section>
        )}

        {/* Next Case Study */}
        <footer className="border-t border-[#E9E6DF]/14 pt-8 flex items-center justify-between">
          <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#E9E6DF]/50">
            Next Case Study
          </span>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-xl text-[#E9E6DF] hover:text-[#A8B5A0] transition-colors"
          >
            {nextProject.name} <ArrowRight className="h-4 w-4" />
          </Link>
        </footer>
      </article>
    </main>
  );
}

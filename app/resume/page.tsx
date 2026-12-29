import type { Metadata } from "next";
import Link from "next/link";
import { Download, ArrowUpRight, Printer } from "lucide-react";
import { CAPABILITIES, JOURNEY, SITE } from "@/data/site";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Devanapally Charan Tej — AI Engineer, Full-Stack Developer, and Product Builder.",
};

export default function ResumePage() {
  return (
    <main id="main-content" className="flex-1 pt-28 pb-24 px-[clamp(20px,3vw,44px)]">
      <div className="mx-auto max-w-4xl space-y-12">
        <header className="flex flex-col gap-6 border-b border-[#E9E6DF]/14 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
              Curriculum Vitae
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-medium tracking-[-0.03em] text-[#E9E6DF]">
              {SITE.fullName}
            </h1>
            <p className="text-sm md:text-base text-[#E9E6DF]/75">{SITE.positioning}</p>
          </div>

          <div className="no-print flex flex-wrap gap-3">
            <a
              href="/resume/charan-tej-resume.pdf"
              download="Devanapally-Charan-Tej-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-[#E9E6DF] px-5 py-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#08090B] hover:bg-[#A8B5A0] transition-colors"
            >
              <Download className="h-3.5 w-3.5" /> Download PDF
            </a>
          </div>
        </header>

        {/* Contact Strip */}
        <section className="grid gap-3 sm:grid-cols-3 rounded-xl border border-[#E9E6DF]/14 bg-[#15171B] p-5 text-sm">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#E9E6DF]/50">
              Email
            </p>
            <a href={`mailto:${SITE.email}`} className="text-[#E9E6DF] hover:text-[#A8B5A0]">
              {SITE.email}
            </a>
          </div>
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#E9E6DF]/50">
              GitHub
            </p>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#E9E6DF] hover:text-[#A8B5A0]"
            >
              github.com/{SITE.githubHandle} <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#E9E6DF]/50">
              Portfolio
            </p>
            <span className="text-[#E9E6DF]">{SITE.domain}</span>
          </div>
        </section>

        {/* Core Skills */}
        <section className="space-y-4">
          <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
            Technical Stack
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {CAPABILITIES.map((cap) => (
              <div key={cap.id} className="rounded-xl border border-[#E9E6DF]/12 bg-[#15171B] p-4 space-y-2">
                <h3 className="font-[family-name:var(--font-display)] text-base text-[#E9E6DF]">
                  {cap.title}
                </h3>
                <p className="font-[family-name:var(--font-mono)] text-xs text-[#E9E6DF]/70 leading-relaxed">
                  {cap.stack.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Engineering Projects */}
        <section className="space-y-5">
          <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
            Selected Engineering Projects
          </h2>
          <div className="space-y-5">
            {PROJECTS.map((proj) => (
              <div key={proj.slug} className="border-b border-[#E9E6DF]/10 pb-5 space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <Link
                    href={`/projects/${proj.slug}`}
                    className="font-[family-name:var(--font-display)] text-xl text-[#E9E6DF] hover:text-[#A8B5A0] transition-colors"
                  >
                    {proj.name} — <span className="text-[#E9E6DF]/75">{proj.tagline}</span>
                  </Link>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[#A8B5A0]">
                    {proj.status}
                  </span>
                </div>
                <p className="text-sm text-[#E9E6DF]/75 leading-relaxed">{proj.summary}</p>
                <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#E9E6DF]/55">
                  {proj.technologies.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Journey & Education */}
        <section className="space-y-4">
          <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
            Experience &amp; Education
          </h2>
          <div className="space-y-4">
            {JOURNEY.map((item) => (
              <div key={item.title} className="flex flex-col gap-1 border-b border-[#E9E6DF]/10 pb-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-[family-name:var(--font-display)] text-lg text-[#E9E6DF]">
                    {item.title} · <span className="text-[#E9E6DF]/65">{item.organization}</span>
                  </h3>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#A8B5A0]">
                    {item.period}
                  </span>
                </div>
                <p className="text-sm text-[#E9E6DF]/72">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="no-print flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs text-[#E9E6DF]/50">
          <Printer className="h-3.5 w-3.5" />
          This page also supports browser print-to-PDF cleanly, or use the direct PDF download above.
        </p>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CAPABILITIES, JOURNEY, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Engineering background, technical philosophy, and capabilities of Devanapally Charan Tej.",
};

export default function AboutPage() {
  return (
    <main id="main-content" className="flex-1 pt-28 pb-24 px-[clamp(20px,3vw,44px)]">
      <div className="mx-auto max-w-5xl space-y-16">
        <header className="space-y-4 max-w-3xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
            About · {SITE.fullName}
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#E9E6DF]">
            Engineering systems where statistical rigor meets product craft.
          </h1>
          <p className="text-base md:text-lg text-[#E9E6DF]/78 leading-relaxed">
            I work across applied AI/ML, full-stack web engineering, and resilient product architecture. My focus is building software that stays honest under evaluation—separating causal impact from correlation, temporal generalization from leakage, and working prototypes from production claims.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-3 border-t border-[#E9E6DF]/14 pt-12">
          <div className="space-y-2">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
              01 / Principle
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-2xl">Problem-First Framing</h2>
            <p className="text-sm text-[#E9E6DF]/72 leading-relaxed">
              Before reaching for complex models, I define the decision boundary, data contracts, latency budget, and failure modes.
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
              02 / Principle
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-2xl">Reproducible Evaluation</h2>
            <p className="text-sm text-[#E9E6DF]/72 leading-relaxed">
              Whether benchmarking eight fraud classifiers or a hybrid BM25 + TF-IDF retriever, evaluation scripts live alongside the code.
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
              03 / Principle
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-2xl">Accessible Interfaces</h2>
            <p className="text-sm text-[#E9E6DF]/72 leading-relaxed">
              Technical depth only matters when stakeholders can inspect it. I build semantic, keyboard-navigable interfaces with restrained motion.
            </p>
          </div>
        </section>

        <section className="space-y-8 border-t border-[#E9E6DF]/14 pt-12">
          <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight">
            Technical Capabilities
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.id}
                className="rounded-2xl border border-[#E9E6DF]/14 bg-[#15171B] p-6 space-y-4"
              >
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#A8B5A0]">
                  {cap.index} · {cap.title}
                </p>
                <p className="text-sm text-[#E9E6DF]/78 leading-relaxed">{cap.summary}</p>
                <div className="flex flex-wrap gap-1.5">
                  {cap.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded bg-[#08090B] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[#E9E6DF]/75"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8 border-t border-[#E9E6DF]/14 pt-12">
          <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight">
            Journey &amp; Focus
          </h2>
          <div className="space-y-6">
            {JOURNEY.map((item) => (
              <div
                key={item.title}
                className="grid gap-2 md:grid-cols-12 border-b border-[#E9E6DF]/10 pb-6"
              >
                <p className="md:col-span-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#A8B5A0]">
                  {item.period}
                </p>
                <div className="md:col-span-9 space-y-1.5">
                  <h3 className="font-[family-name:var(--font-display)] text-xl text-[#E9E6DF]">
                    {item.title}
                  </h3>
                  <p className="font-[family-name:var(--font-mono)] text-xs text-[#E9E6DF]/55">
                    {item.organization}
                  </p>
                  <p className="text-sm text-[#E9E6DF]/75 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-[#E9E6DF] px-6 py-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#08090B] hover:bg-[#A8B5A0] transition-colors"
          >
            View Projects <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/resume"
            className="inline-flex items-center gap-2 rounded-full border border-[#E9E6DF]/30 px-6 py-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#E9E6DF] hover:border-[#E9E6DF] transition-colors"
          >
            View Resume
          </Link>
        </div>
      </div>
    </main>
  );
}

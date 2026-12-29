import type { Metadata } from "next";
import { getAllArticles, WRITING_CATEGORIES } from "@/lib/writing";
import { WritingDirectoryClient } from "@/components/WritingDirectoryClient";

export const metadata: Metadata = {
  title: "Technical Writing",
  description:
    "MDX engineering articles on AI/ML, generative AI, full-stack engineering, system design, and product architecture.",
};

export default function WritingPage() {
  const articles = getAllArticles();

  return (
    <main id="main-content" className="flex-1 pt-28 pb-24 px-[clamp(20px,3vw,44px)]">
      <div className="mx-auto max-w-5xl space-y-12">
        <header className="space-y-4 max-w-3xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
            Engineering Journal · MDX Publication
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#E9E6DF]">
            Technical Writing
          </h1>
          <p className="text-base md:text-lg text-[#E9E6DF]/75 leading-relaxed">
            Deep dives into causal uplift, temporal fraud evaluation, hybrid RAG, zero-grid protocols, and product state machines.
          </p>
        </header>

        <WritingDirectoryClient articles={articles} categories={WRITING_CATEGORIES} />
      </div>
    </main>
  );
}

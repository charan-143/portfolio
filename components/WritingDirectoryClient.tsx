"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ArticleMeta, WritingCategory } from "@/lib/writing";

export function WritingDirectoryClient({
  articles,
  categories,
}: {
  articles: ArticleMeta[];
  categories: readonly WritingCategory[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | WritingCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <div className="space-y-10">
      <div
        role="group"
        aria-label="Filter articles by category"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          onClick={() => setSelectedCategory("All")}
          aria-pressed={selectedCategory === "All"}
          className={`rounded-full px-4 py-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.08em] transition-colors ${
            selectedCategory === "All"
              ? "bg-[#E9E6DF] text-[#08090B]"
              : "border border-[#E9E6DF]/20 bg-[#15171B] text-[#E9E6DF]/75 hover:border-[#E9E6DF]/45 hover:text-[#E9E6DF]"
          }`}
        >
          All ({articles.length})
        </button>
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={active}
              className={`rounded-full px-4 py-2 font-[family-name:var(--font-mono)] text-xs transition-colors ${
                active
                  ? "bg-[#E9E6DF] text-[#08090B]"
                  : "border border-[#E9E6DF]/20 bg-[#15171B] text-[#E9E6DF]/75 hover:border-[#E9E6DF]/45 hover:text-[#E9E6DF]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-[#E9E6DF]/12 border-t border-b border-[#E9E6DF]/12">
        {filtered.map((article) => (
          <article key={article.slug} className="py-7">
            <Link
              href={`/writing/${article.slug}`}
              className="group grid gap-4 md:grid-cols-12 items-start"
            >
              <div className="md:col-span-3 space-y-1">
                <p className="font-[family-name:var(--font-mono)] text-xs text-[#A8B5A0]">
                  {article.date}
                </p>
                <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.08em] text-[#E9E6DF]/55">
                  {article.readingTime}
                </p>
              </div>

              <div className="md:col-span-7 space-y-2">
                <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[#A8B5A0]">
                  {article.category}
                </p>
                <h2 className="font-[family-name:var(--font-display)] text-2xl tracking-tight text-[#E9E6DF] group-hover:text-[#A8B5A0] transition-colors">
                  {article.title}
                </h2>
                <p className="text-sm text-[#E9E6DF]/75 leading-relaxed">
                  {article.description}
                </p>
              </div>

              <div className="md:col-span-2 flex md:justify-end">
                <span className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#E9E6DF]/80 group-hover:text-[#E9E6DF]">
                  Read <ArrowUpRight className="h-3.5 w-3.5 text-[#A8B5A0]" />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

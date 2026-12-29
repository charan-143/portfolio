import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getAllArticles, getArticleBySlug } from "@/lib/writing";
import { getProjectBySlug } from "@/data/projects";
import { SITE } from "@/data/site";

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.description,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      authors: [SITE.fullName],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = article.relatedProjects
    .map((pSlug) => getProjectBySlug(pSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    author: {
      "@type": "Person",
      name: SITE.fullName,
      url: SITE.url,
    },
  };

  return (
    <main id="main-content" className="flex-1 pt-28 pb-24 px-[clamp(20px,3vw,44px)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <Link
            href="/writing"
            className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#E9E6DF]/65 hover:text-[#E9E6DF] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Articles
          </Link>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Main Article */}
          <article className="lg:col-span-8 min-w-0">
            <header className="space-y-4 border-b border-[#E9E6DF]/14 pb-8 mb-8">
              <div className="flex flex-wrap items-center gap-3 font-[family-name:var(--font-mono)] text-xs text-[#A8B5A0]">
                <span className="uppercase tracking-[0.1em]">{article.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={article.date}>{article.date}</time>
                <span aria-hidden="true">·</span>
                <span>{article.readingTime}</span>
              </div>

              <h1 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.03em] text-[#E9E6DF]">
                {article.title}
              </h1>

              <p className="text-base md:text-lg text-[#E9E6DF]/78 leading-relaxed">
                {article.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-[#15171B] border border-[#E9E6DF]/12 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#E9E6DF]/70"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </header>

            <div className="prose-editorial">
              <Suspense fallback={<div className="py-8 text-sm text-[#E9E6DF]/50">Loading article...</div>}>
                <MDXRemote
                  source={article.content}
                  options={{
                    mdxOptions: {
                      remarkPlugins: [remarkGfm],
                      rehypePlugins: [
                        rehypeSlug,
                        [
                          rehypePrettyCode,
                          {
                            theme: "vitesse-dark",
                            keepBackground: false,
                          },
                        ],
                      ],
                    },
                  }}
                />
              </Suspense>
            </div>

            {/* References */}
            {article.references.length > 0 && (
              <section className="mt-14 border-t border-[#E9E6DF]/14 pt-8 space-y-4">
                <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
                  References
                </h2>
                <ul className="space-y-2.5 text-sm">
                  {article.references.map((ref) => (
                    <li key={ref.url}>
                      {ref.url.startsWith("/") ? (
                        <Link
                          href={ref.url}
                          className="inline-flex items-center gap-1.5 text-[#E9E6DF]/85 hover:text-[#A8B5A0] transition-colors"
                        >
                          <span>{ref.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#A8B5A0]" />
                        </Link>
                      ) : (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#E9E6DF]/85 hover:text-[#A8B5A0] transition-colors"
                        >
                          <span>{ref.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#A8B5A0]" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>

          {/* Sidebar: TOC + Related Projects */}
          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            {article.toc.length > 0 && (
              <nav
                aria-label="Table of contents"
                className="rounded-xl border border-[#E9E6DF]/14 bg-[#15171B] p-5 space-y-3"
              >
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
                  Table of Contents
                </p>
                <ul className="space-y-2 text-sm">
                  {article.toc.map((item) => (
                    <li key={item.id} className={item.level === 3 ? "pl-3" : ""}>
                      <a
                        href={`#${item.id}`}
                        className="text-[#E9E6DF]/72 hover:text-[#E9E6DF] transition-colors"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {related.length > 0 && (
              <div className="rounded-xl border border-[#E9E6DF]/14 bg-[#15171B] p-5 space-y-4">
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#A8B5A0]">
                  Related Projects
                </p>
                <div className="space-y-3">
                  {related.map((proj) => (
                    <Link
                      key={proj.slug}
                      href={`/projects/${proj.slug}`}
                      className="block rounded-lg border border-[#E9E6DF]/10 bg-[#08090B] p-3.5 hover:border-[#A8B5A0]/50 transition-colors"
                    >
                      <p className="font-[family-name:var(--font-display)] text-base text-[#E9E6DF]">
                        {proj.name}
                      </p>
                      <p className="text-xs text-[#E9E6DF]/60">{proj.tagline}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}

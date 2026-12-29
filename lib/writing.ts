import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

export const WRITING_CATEGORIES = [
  "Artificial Intelligence and Machine Learning",
  "Generative AI and Agentic Systems",
  "Full-Stack Engineering",
  "System Design",
  "Product Engineering",
  "Engineering Journal",
] as const;

export type WritingCategory = (typeof WRITING_CATEGORIES)[number];

export interface ArticleReference {
  title: string;
  url: string;
}

export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: WritingCategory;
  tags: string[];
  readingTime: string;
  relatedProjects: string[];
  references: ArticleReference[];
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ArticleDetail extends ArticleMeta {
  content: string;
  toc: TocItem[];
}

const WRITING_DIR = path.join(process.cwd(), "content", "writing");

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export function extractToc(markdown: string): TocItem[] {
  const lines = markdown.split("\n");
  const toc: TocItem[] = [];
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const h2 = /^##\s+(.+)$/.exec(line);
    if (h2) {
      const text = h2[1].replace(/`/g, "").trim();
      toc.push({ id: slugifyHeading(text), text, level: 2 });
      continue;
    }
    const h3 = /^###\s+(.+)$/.exec(line);
    if (h3) {
      const text = h3[1].replace(/`/g, "").trim();
      toc.push({ id: slugifyHeading(text), text, level: 3 });
    }
  }
  return toc;
}

export function getAllArticles(): ArticleMeta[] {
  if (!fs.existsSync(WRITING_DIR)) return [];
  const files = fs.readdirSync(WRITING_DIR).filter((f) => f.endsWith(".mdx"));

  const articles = files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(WRITING_DIR, filename), "utf8");
    const { data, content } = matter(raw);
    const rt = readingTime(content);

    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ""),
      date: String(data.date ?? "2026-01-01"),
      category: (data.category as WritingCategory) ?? "Engineering Journal",
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      readingTime: rt.text,
      relatedProjects: Array.isArray(data.relatedProjects)
        ? data.relatedProjects.map(String)
        : [],
      references: Array.isArray(data.references)
        ? data.references.map((r: { title?: string; url?: string }) => ({
            title: String(r.title ?? ""),
            url: String(r.url ?? ""),
          }))
        : [],
    };
  });

  return articles.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticleBySlug(slug: string): ArticleDetail | null {
  const fullPath = path.join(WRITING_DIR, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const rt = readingTime(content);

  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: String(data.date ?? "2026-01-01"),
    category: (data.category as WritingCategory) ?? "Engineering Journal",
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingTime: rt.text,
    relatedProjects: Array.isArray(data.relatedProjects)
      ? data.relatedProjects.map(String)
      : [],
    references: Array.isArray(data.references)
      ? data.references.map((r: { title?: string; url?: string }) => ({
          title: String(r.title ?? ""),
          url: String(r.url ?? ""),
        }))
      : [],
    content,
    toc: extractToc(content),
  };
}

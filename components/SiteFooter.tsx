import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="no-print relative z-20 border-t border-[#E9E6DF]/14 bg-[#08090B] text-[#E9E6DF]">
      <div className="mx-auto max-w-6xl px-[clamp(20px,3vw,44px)] py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
              {SITE.domain}
            </p>
            <p className="font-[family-name:var(--font-display)] text-2xl tracking-tight text-[#E9E6DF]">
              {SITE.fullName}
            </p>
            <p className="max-w-sm text-sm text-[#E9E6DF]/65 leading-relaxed">
              {SITE.positioning}. Focused on causal AI, reliable full-stack engineering, and
              honest, measurable systems.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#E9E6DF]/50">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-[#E9E6DF]/75 hover:text-[#E9E6DF] transition-colors">
                  Home
                </Link>
              </li>
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#E9E6DF]/75 hover:text-[#E9E6DF] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#E9E6DF]/50">
              Connect
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-1.5 text-[#E9E6DF]/80 hover:text-[#A8B5A0] transition-colors"
                >
                  <span>{SITE.email}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#E9E6DF]/80 hover:text-[#A8B5A0] transition-colors"
                >
                  <span>GitHub (@{SITE.githubHandle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#E9E6DF]/80 hover:text-[#A8B5A0] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E9E6DF]/12 pt-6 text-xs text-[#E9E6DF]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE.fullName}. Built with Next.js App Router &amp; MDX.</p>
          <p className="font-[family-name:var(--font-mono)]">
            {SITE.availability}
          </p>
        </div>
      </div>
    </footer>
  );
}

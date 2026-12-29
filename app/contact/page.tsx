import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Devanapally Charan Tej for AI Engineering, Full-Stack Development, and Product Builder opportunities.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="flex-1 pt-28 pb-24 px-[clamp(20px,3vw,44px)]">
      <div className="mx-auto max-w-4xl space-y-12">
        <header className="space-y-4 max-w-2xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
            Contact
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#E9E6DF]">
            Let&apos;s discuss engineering roles or systems.
          </h1>
          <p className="text-base text-[#E9E6DF]/75 leading-relaxed">
            {SITE.availability} Reach out directly by email or inspect my repositories on GitHub.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4 space-y-5">
            <div className="rounded-xl border border-[#E9E6DF]/14 bg-[#15171B] p-5 space-y-4">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#E9E6DF]/50">
                  Direct Email
                </p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-1 block text-sm text-[#E9E6DF] hover:text-[#A8B5A0] break-all"
                >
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
                  className="mt-1 inline-flex items-center gap-1 text-sm text-[#E9E6DF] hover:text-[#A8B5A0]"
                >
                  github.com/{SITE.githubHandle} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#E9E6DF]/50">
                  LinkedIn
                </p>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm text-[#E9E6DF] hover:text-[#A8B5A0]"
                >
                  LinkedIn Profile <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}

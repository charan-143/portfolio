import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main-content" className="flex-1 flex items-center justify-center px-6 py-32">
      <div className="max-w-md space-y-5 text-center">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#A8B5A0]">
          404 / Route Not Found
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl tracking-tight text-[#E9E6DF]">
          Out of Frame
        </h1>
        <p className="text-sm text-[#E9E6DF]/70 leading-relaxed">
          The page you requested does not exist or has moved. Return to the main portfolio or browse the project directory.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#E9E6DF] px-5 py-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#08090B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-[#E9E6DF]/30 px-5 py-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#E9E6DF]"
          >
            Projects
          </Link>
        </div>
      </div>
    </main>
  );
}

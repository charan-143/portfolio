"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" className="flex-1 flex items-center justify-center px-6 py-32">
      <div className="max-w-md space-y-5 text-center">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#A8B5A0]">
          Runtime Error
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight text-[#E9E6DF]">
          Something went wrong
        </h1>
        <p className="text-sm text-[#E9E6DF]/70 leading-relaxed">
          An unexpected error occurred while rendering this view. You can retry or return home.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-full bg-[#E9E6DF] px-5 py-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#08090B]"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="rounded-full border border-[#E9E6DF]/30 px-5 py-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#E9E6DF]"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}

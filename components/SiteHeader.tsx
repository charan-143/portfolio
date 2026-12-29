"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print fixed top-0 inset-x-0 z-50 pointer-events-none bg-gradient-to-b from-[#08090B]/85 via-[#08090B]/40 to-transparent">
      <div className="mx-auto flex items-center justify-between gap-4 px-[clamp(20px,3vw,44px)] py-4 md:py-5">
        {/* Left: Elliptical brand mark inspired by Renaissance Film */}
        <Link
          href="/"
          aria-label={`${SITE.name} Home`}
          className="btn-press pointer-events-auto inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[#E9E6DF]/35 bg-[#08090B]/80 backdrop-blur-sm px-4 py-1.5 text-sm font-[family-name:var(--font-display)] tracking-tight text-[#E9E6DF] hover:border-[#E9E6DF] hover:bg-[#15171B]"
        >
          <span
            className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#A8B5A0]"
            aria-hidden="true"
          />
          <span>CT / dev</span>
        </Link>

        {/* Center/Right: Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="pointer-events-auto hidden md:flex items-center gap-1 rounded-full border border-[#E9E6DF]/18 bg-[#08090B]/80 backdrop-blur-sm px-2 py-1"
        >
          {NAV_LINKS.filter((item) => item.href !== "/contact").map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`btn-press rounded-full px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] ${
                  active
                    ? "bg-[#15171B] text-[#E9E6DF]"
                    : "text-[#E9E6DF]/70 hover:text-[#E9E6DF]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Split Contact Pill (Renaissance Film reference) + Mobile Menu Button */}
        <div className="pointer-events-auto flex shrink-0 items-center gap-2">
          <Link
            href="/contact"
            className="btn-press group hidden sm:inline-flex items-center rounded-full border border-[#E9E6DF]/35 bg-[#08090B]/80 backdrop-blur-sm text-[#E9E6DF] hover:bg-[#E9E6DF] hover:text-[#08090B]"
          >
            <span className="px-4 py-1.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em]">
              Contact
            </span>
            <span
              className="border-s border-[#E9E6DF]/30 px-3 py-1.5 transition-[border-color] duration-200 group-hover:border-[#08090B]/25"
              aria-hidden="true"
            >
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="btn-press md:hidden inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E9E6DF]/30 bg-[#08090B]/85 text-[#E9E6DF] hover:border-[#E9E6DF]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4 shrink-0" />
            ) : (
              <Menu className="h-4 w-4 shrink-0" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="pointer-events-auto md:hidden mx-4 mt-1 rounded-2xl border border-[#E9E6DF]/20 bg-[#15171B] p-4 shadow-2xl"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3 py-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] ${
                pathname === "/" ? "bg-[#08090B] text-[#E9E6DF]" : "text-[#E9E6DF]/75"
              }`}
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] ${
                    active ? "bg-[#08090B] text-[#E9E6DF]" : "text-[#E9E6DF]/75"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.positioning}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Personal engineering portfolio of Devanapally Charan Tej: AI Engineer, Full-Stack Developer, and Product Builder. Causal AI, fraud risk modeling, hybrid RAG, and offline-first systems.",
  keywords: [
    "Charan Tej",
    "Devanapally Charan Tej",
    "AI Engineer",
    "Full-Stack Developer",
    "Product Builder",
    "Causal AI",
    "FraudShield",
    "EcoScholar",
    "Setu",
    "IncrementIQ",
    "Utsav",
  ],
  authors: [{ name: SITE.fullName, url: SITE.url }],
  creator: SITE.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.domain,
    title: `${SITE.name} — ${SITE.positioning}`,
    description: SITE.headline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.positioning}`,
    description: SITE.headline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.fullName,
    alternateName: SITE.name,
    url: SITE.url,
    email: SITE.email,
    jobTitle: "AI Engineer & Full-Stack Developer",
    sameAs: [SITE.github, SITE.linkedin],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#08090B] text-[#E9E6DF]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SiteHeader />
        <div className="flex-1 flex flex-col">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}

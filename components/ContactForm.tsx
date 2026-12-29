"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { SITE } from "@/data/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("AI / ML Engineering Role");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleComposeMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[charantej.dev] ${topic} — ${name || "Inquiry"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply-To: ${email}\nTopic: ${topic}\n\n${message}`
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleComposeMailto}
        className="rounded-2xl border border-[#E9E6DF]/14 bg-[#15171B] p-6 md:p-8 space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="contact-name"
              className="block font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#E9E6DF]/75"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="w-full rounded-lg border border-[#E9E6DF]/20 bg-[#08090B] px-3.5 py-2.5 text-sm text-[#E9E6DF] placeholder:text-[#E9E6DF]/35"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="contact-email"
              className="block font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#E9E6DF]/75"
            >
              Your Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@company.com"
              className="w-full rounded-lg border border-[#E9E6DF]/20 bg-[#08090B] px-3.5 py-2.5 text-sm text-[#E9E6DF] placeholder:text-[#E9E6DF]/35"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-topic"
            className="block font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#E9E6DF]/75"
          >
            Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-lg border border-[#E9E6DF]/20 bg-[#08090B] px-3.5 py-2.5 text-sm text-[#E9E6DF]"
          >
            <option>AI / ML Engineering Role</option>
            <option>Full-Stack Developer Role</option>
            <option>Product Engineering / Founding Engineer</option>
            <option>Technical Collaboration / Project Walkthrough</option>
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-message"
            className="block font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#E9E6DF]/75"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share role details, team context, or a project question..."
            className="w-full rounded-lg border border-[#E9E6DF]/20 bg-[#08090B] px-3.5 py-2.5 text-sm text-[#E9E6DF] placeholder:text-[#E9E6DF]/35"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-[#E9E6DF] px-6 py-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#08090B] hover:bg-[#A8B5A0] transition-colors"
          >
            <Mail className="h-3.5 w-3.5" /> Open in Email Client
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-[#E9E6DF]/25 px-4 py-2.5 font-[family-name:var(--font-mono)] text-xs text-[#E9E6DF]/80 hover:border-[#E9E6DF] transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#A8B5A0]" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied email" : `Copy ${SITE.email}`}
          </button>
        </div>

        <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#E9E6DF]/50">
          Note: This static portfolio opens your default email client via mailto rather than storing form submissions on a server.
        </p>
      </form>
    </div>
  );
}

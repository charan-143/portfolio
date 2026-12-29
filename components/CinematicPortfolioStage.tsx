"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ArrowUpRight, FileText, Pause, Play } from "lucide-react";
import { CAPABILITIES, JOURNEY, SITE } from "@/data/site";
import type { ProjectCaseStudy } from "@/data/projects";
import type { ArticleMeta } from "@/lib/writing";

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

interface CinematicPortfolioStageProps {
  featuredProjects: ProjectCaseStudy[];
  recentArticles: ArticleMeta[];
}

const CHAPTERS = [
  { id: "identity", index: "01", label: "Identity" },
  { id: "philosophy", index: "02", label: "Philosophy" },
  { id: "selected-work", index: "03", label: "Selected Work" },
  { id: "capabilities", index: "04", label: "Capabilities" },
  { id: "journey", index: "05", label: "Journey" },
  { id: "journal", index: "06", label: "Journal" },
  { id: "closing", index: "07", label: "Closing" },
] as const;

// Piecewise plateau table (craft.md): flat where people read, steeper between chapters.
// Maps normalized scroll u in [0..1] -> story s in [0..6].
const SCROLL_STOPS: Array<[number, number]> = [
  [0.0, 0.0],
  [0.07, 0.05],
  [0.14, 0.95],
  [0.22, 1.05],
  [0.3, 1.95],
  [0.38, 2.05],
  [0.46, 2.95],
  [0.54, 3.05],
  [0.62, 3.95],
  [0.7, 4.05],
  [0.78, 4.95],
  [0.86, 5.05],
  [0.93, 5.95],
  [1.0, 6.0],
];

// Normalized scroll positions at the center of each chapter plateau for jumpToChapter
const CHAPTER_SCROLL_CENTERS = [0.0, 0.18, 0.34, 0.5, 0.66, 0.82, 0.97];

function mapScrollToStory(u: number): number {
  const x = clamp(u, 0, 1);
  for (let i = 0; i < SCROLL_STOPS.length - 1; i++) {
    const [u0, s0] = SCROLL_STOPS[i];
    const [u1, s1] = SCROLL_STOPS[i + 1];
    if (x >= u0 && x <= u1) {
      const t = (x - u0) / Math.max(1e-6, u1 - u0);
      return s0 + (s1 - s0) * t;
    }
  }
  return 6;
}

function clamp(v: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Computes chapter visibility [0..1] over normalized story progress s in [0..6].
 * Chapter i peaks around s = i, with smooth entry and exit so scrolling backward reverses cleanly.
 */
function chapterWeight(s: number, index: number, total: number) {
  if (index === 0) {
    if (s <= 0.45) return 1;
    return 1 - smoothstep(0.45, 0.88, s);
  }
  if (index === total - 1) {
    return smoothstep(index - 0.65, index - 0.2, s);
  }
  const enter = smoothstep(index - 0.65, index - 0.2, s);
  const exit = 1 - smoothstep(index + 0.3, index + 0.72, s);
  return Math.min(enter, exit);
}

export function CinematicPortfolioStage({
  featuredProjects,
  recentArticles,
}: CinematicPortfolioStageProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [paused, setPaused] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [storyS, setStoryS] = useState(0);

  const pausedRef = useRef(false);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // Scroll-scrubbed loop + Ambrel/Renaissance hybrid canvas engine
  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let currentS = 0;
    let animTime = 0;

    // 180 deterministic seeded strands (Ambrel-inspired light fibres)
    const STRAND_COUNT = 180;
    const strands = Array.from({ length: STRAND_COUNT }, (_, i) => {
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const r1 = seed1 - Math.floor(seed1);
      const seed2 = Math.sin(i * 78.233) * 19341.123;
      const r2 = seed2 - Math.floor(seed2);
      const seed3 = Math.sin(i * 45.164) * 28411.771;
      const r3 = seed3 - Math.floor(seed3);
      return {
        r1,
        r2,
        r3,
        angle: (i / STRAND_COUNT) * Math.PI * 2,
        speed: 0.45 + r1 * 0.95,
        freq: 1.4 + r2 * 2.4,
        phase: r1 * Math.PI * 2,
        isSage: i % 3 === 0,
        wallOffset: (r3 - 0.5) * 0.045,
      };
    });

    // 22 defocused bokeh discs (Ambrel depth-of-field layer)
    const bokehDiscs = Array.from({ length: 22 }, (_, i) => {
      const s1 = Math.sin(i * 91.7) * 12345.67;
      const r1 = s1 - Math.floor(s1);
      const s2 = Math.sin(i * 37.3) * 54321.19;
      const r2 = s2 - Math.floor(s2);
      return {
        x: 0.1 + r1 * 0.85,
        y: 0.15 + r2 * 0.7,
        radius: 14 + r1 * r1 * 68,
        speed: 0.15 + r2 * 0.25,
        phase: r1 * Math.PI * 2,
        isSage: i % 2 === 0,
      };
    });

    // Renaissance-inspired tracking reticles for Chapter 1 (right-half focal zone)
    const boxes = Array.from({ length: 6 }, (_, i) => ({
      x: 0.48 + ((i * 0.08) % 0.36),
      y: 0.24 + ((i * 0.14) % 0.44),
      val: (0.84 + i * 0.023).toFixed(4),
      nextHop: 850 + i * 320,
    }));

    const computeTargetS = () => {
      const track = trackRef.current;
      if (!track) return 0;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const scrolled = clamp(-rect.top / scrollable, 0, 1);
      return mapScrollToStory(scrolled);
    };

    const drawCanvas = (s: number, t: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      ctx.clearRect(0, 0, cw, ch);

      const cx = cw * 0.5;
      const cy = ch * 0.5;
      const minDim = Math.min(cw, ch);

      // Subtle atmospheric radial vignette behind focal geometry
      const radGrad = ctx.createRadialGradient(
        cx + (1 - smoothstep(0, 2, s)) * cw * 0.18,
        cy,
        minDim * 0.04,
        cx,
        cy,
        minDim * 0.72
      );
      radGrad.addColorStop(0, "rgba(168, 181, 160, 0.09)");
      radGrad.addColorStop(0.55, "rgba(233, 230, 223, 0.03)");
      radGrad.addColorStop(1, "rgba(8, 9, 11, 0)");
      ctx.fillStyle = radGrad;
      ctx.fillRect(0, 0, cw, ch);

      // 1. Renaissance Film pull-back concentric frames with architectural corner ticks
      const pullback = smoothstep(0, 6, s);
      const frameCount = 4;
      for (let f = 0; f < frameCount; f++) {
        const scale = (1.16 - pullback * 0.58) * Math.pow(1.42, f - 1);
        const fw = cw * 0.74 * scale;
        const fh = ch * 0.68 * scale;
        const x0 = cx - fw / 2;
        const y0 = cy - fh / 2;
        const alpha = clamp(0.22 - Math.abs(f - s * 0.45) * 0.04, 0.04, 0.24);
        ctx.strokeStyle = `rgba(233, 230, 223, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(x0, y0, fw, fh);

        // Corner ticks
        const tick = Math.min(14, fw * 0.04);
        ctx.strokeStyle = `rgba(168, 181, 160, ${alpha * 1.4})`;
        ctx.beginPath();
        ctx.moveTo(x0, y0 + tick);
        ctx.lineTo(x0, y0);
        ctx.lineTo(x0 + tick, y0);
        ctx.moveTo(x0 + fw - tick, y0);
        ctx.lineTo(x0 + fw, y0);
        ctx.lineTo(x0 + fw, y0 + tick);
        ctx.moveTo(x0, y0 + fh - tick);
        ctx.lineTo(x0, y0 + fh);
        ctx.lineTo(x0 + tick, y0 + fh);
        ctx.moveTo(x0 + fw - tick, y0 + fh);
        ctx.lineTo(x0 + fw, y0 + fh);
        ctx.lineTo(x0 + fw, y0 + fh - tick);
        ctx.stroke();
      }

      // 2. Additive-blended Ambrel light fibres + particle wall + bokeh
      const fanToMesh = smoothstep(0.6, 2.6, s);
      const meshToIris = smoothstep(3.9, 5.8, s);
      const wallVisibility = 1 - smoothstep(1.3, 2.3, s);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // Bokeh discs (fade out as camera pulls back past Chapter 2)
      const bokehFade = 1 - smoothstep(1.2, 2.6, s);
      if (bokehFade > 0.02) {
        for (let b = 0; b < bokehDiscs.length; b++) {
          const dk = bokehDiscs[b];
          const bx = ((dk.x - s * 0.04 * dk.speed) % 1) * cw;
          const by = dk.y * ch + Math.sin(t * dk.speed + dk.phase) * 14;
          const g = ctx.createRadialGradient(bx, by, 0, bx, by, dk.radius);
          const col = dk.isSage ? "168, 181, 160" : "233, 230, 223";
          g.addColorStop(0, `rgba(${col}, ${0.075 * bokehFade})`);
          g.addColorStop(0.6, `rgba(${col}, ${0.025 * bokehFade})`);
          g.addColorStop(1, `rgba(${col}, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(bx, by, dk.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Strands
      for (let i = 0; i < STRAND_COUNT; i++) {
        const st = strands[i];
        const steps = 22;
        ctx.beginPath();

        let wallPx = 0;
        let wallPy = 0;

        for (let k = 0; k <= steps; k++) {
          const u = k / steps;

          // Mode A: Flowing Fan from right edge (s ~ 0..1)
          const fanSpread = (st.r1 - 0.5) * 1.55;
          const fanX = cw * (0.96 - u * (0.5 + st.wallOffset));
          const fanY =
            cy +
            fanSpread * ch * 0.44 * Math.pow(u, 0.84) +
            Math.sin(u * st.freq * 3.1 + t * st.speed + st.phase) * (16 * u);

          // Mode B: Woven Hourglass / Neural Mesh (s ~ 2..4)
          const twist = (s - 2) * 0.65;
          const ringR = minDim * (0.36 - 0.24 * Math.sin(u * Math.PI));
          const a = st.angle + u * twist + Math.sin(t * 0.42 + st.phase) * 0.08;
          const meshX = cx + (u - 0.5) * cw * 0.72;
          const meshY = cy + Math.sin(a) * ringR * 0.74;

          // Mode C: Radial Iris (s ~ 5..6)
          const irisInner = minDim * 0.13;
          const irisOuter = minDim * (0.44 + st.r2 * 0.18);
          const irisR = irisInner + u * (irisOuter - irisInner);
          const irisA = st.angle + Math.sin(t * 0.28 + st.r1 * 4) * 0.06;
          const irisX = cx + Math.cos(irisA) * irisR;
          const irisY = cy + Math.sin(irisA) * irisR;

          const x1 = fanX * (1 - fanToMesh) + meshX * fanToMesh;
          const y1 = fanY * (1 - fanToMesh) + meshY * fanToMesh;
          const px = x1 * (1 - meshToIris) + irisX * meshToIris;
          const py = y1 * (1 - meshToIris) + irisY * meshToIris;

          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);

          if (k === steps) {
            wallPx = px;
            wallPy = py;
          }
        }

        const baseAlpha = 0.08 + st.r2 * 0.14;
        ctx.strokeStyle = st.isSage
          ? `rgba(168, 181, 160, ${baseAlpha * 1.3})`
          : `rgba(233, 230, 223, ${baseAlpha})`;
        ctx.lineWidth = st.isSage ? 1.35 : 0.95;
        ctx.stroke();

        // Particle wall bead at strand ending in early chapters
        if (wallVisibility > 0.03 && i % 2 === 0) {
          const beadR = 1.6 + st.r3 * 2.2;
          ctx.fillStyle = st.isSage
            ? `rgba(168, 181, 160, ${0.42 * wallVisibility})`
            : `rgba(233, 230, 223, ${0.38 * wallVisibility})`;
          ctx.beginPath();
          ctx.arc(wallPx, wallPy, beadR, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // 3. Renaissance Film tracking reticles (fade out after Chapter 1)
      const trackingAlpha = 1 - smoothstep(0.15, 0.72, s);
      if (trackingAlpha > 0.02 && cw >= 640) {
        ctx.save();
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        const pairs = [
          [0, 3],
          [1, 4],
          [2, 5],
        ];
        ctx.strokeStyle = `rgba(233, 230, 223, ${0.22 * trackingAlpha})`;
        ctx.lineWidth = 1;
        for (const [a, b] of pairs) {
          ctx.beginPath();
          ctx.moveTo(boxes[a].x * cw, boxes[a].y * ch);
          ctx.lineTo(boxes[b].x * cw, boxes[b].y * ch);
          ctx.stroke();
        }

        for (let i = 0; i < boxes.length; i++) {
          const box = boxes[i];
          const bx = box.x * cw;
          const by = box.y * ch;
          const size = Math.max(40, cw * 0.038);
          ctx.fillStyle = `rgba(168, 181, 160, ${0.08 * trackingAlpha})`;
          ctx.fillRect(bx - size / 2, by - size / 2, size, size);
          ctx.strokeStyle = `rgba(233, 230, 223, ${0.48 * trackingAlpha})`;
          ctx.strokeRect(bx - size / 2, by - size / 2, size, size);
          ctx.fillStyle = `rgba(233, 230, 223, ${0.8 * trackingAlpha})`;
          ctx.fillText(box.val, bx, by);
        }
        ctx.restore();
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - lastTime);
      lastTime = now;

      if (!pausedRef.current) {
        animTime += dt * 0.001;
        for (let i = 0; i < boxes.length; i++) {
          boxes[i].nextHop -= dt;
          if (boxes[i].nextHop <= 0) {
            boxes[i].nextHop = 750 + Math.random() * 900;
            boxes[i].x = clamp(boxes[i].x + (Math.random() - 0.5) * 0.06, 0.46, 0.85);
            boxes[i].y = clamp(boxes[i].y + (Math.random() - 0.5) * 0.06, 0.22, 0.7);
            boxes[i].val = (0.74 + Math.random() * 0.25).toFixed(4);
          }
        }
      }

      const goalS = computeTargetS();
      // Exponential smoothing (craft.md: dt / 120)
      currentS += (goalS - currentS) * (1 - Math.exp(-dt / 120));
      if (Math.abs(goalS - currentS) < 0.0005) currentS = goalS;

      const nearest = Math.round(currentS);
      setActiveChapter((prev) => (prev !== nearest ? nearest : prev));
      setStoryS(currentS);
      drawCanvas(currentS, animTime);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const jumpToChapter = (index: number) => {
    if (reducedMotion) {
      document.getElementById(CHAPTERS[index].id)?.scrollIntoView({ behavior: "auto" });
      return;
    }
    const track = trackRef.current;
    if (!track) return;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const targetY = trackTop + CHAPTER_SCROLL_CENTERS[index] * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  // Static accessible fallback for prefers-reduced-motion
  if (reducedMotion) {
    return (
      <main id="main-content" className="pt-24 pb-20">
        <div className="mx-auto max-w-6xl px-[clamp(20px,3vw,44px)] space-y-24">
          <section id="identity" className="space-y-6 pt-8">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#A8B5A0]">
              01 / Identity · {SITE.domain}
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-[#E9E6DF]">
              {SITE.fullName}
            </h1>
            <p className="max-w-2xl text-lg text-[#E9E6DF]/80 leading-relaxed">
              {SITE.positioning}. {SITE.headline}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/projects"
                className="btn-press inline-flex items-center gap-2 rounded-full bg-[#E9E6DF] px-5 py-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#08090B]"
              >
                Explore Case Studies <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
              <Link
                href="/resume"
                className="btn-press inline-flex items-center gap-2 rounded-full border border-[#E9E6DF]/30 px-5 py-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#E9E6DF]"
              >
                Resume <FileText className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </div>
          </section>

          <section id="philosophy" className="border-t border-[#E9E6DF]/14 pt-14 space-y-6">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#A8B5A0]">
              02 / Engineering Philosophy
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl tracking-tight">
              First-principles systems. Honest evaluation. Zero fabricated claims.
            </h2>
            <p className="max-w-2xl text-[#E9E6DF]/75 leading-relaxed">
              Every model is benchmarked against temporal leakage and operational cost curves. Every product separates verified evidence from ongoing prototypes.
            </p>
          </section>

          <section id="selected-work" className="border-t border-[#E9E6DF]/14 pt-14 space-y-8">
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#A8B5A0]">
                  03 / Selected Projects
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl md:text-4xl tracking-tight">
                  IncrementIQ, FraudShield &amp; Utsav
                </h2>
              </div>
              <Link href="/projects" className="shrink-0 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#A8B5A0] hover:text-[#E9E6DF]">
                All 6 Projects →
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {featuredProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="card-interactive rounded-xl border border-[#E9E6DF]/14 bg-[#15171B] p-6 space-y-3 hover:border-[#A8B5A0]/50"
                >
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#A8B5A0]">
                    {project.status}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#E9E6DF]">
                    {project.name}
                  </h3>
                  <p className="text-sm text-[#E9E6DF]/70">{project.tagline}</p>
                </Link>
              ))}
            </div>
          </section>

          <section id="capabilities" className="border-t border-[#E9E6DF]/14 pt-14 space-y-8">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#A8B5A0]">
              04 / Technical Capabilities
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {CAPABILITIES.map((cap) => (
                <div key={cap.id} className="rounded-xl border border-[#E9E6DF]/14 bg-[#15171B] p-6 space-y-3">
                  <h3 className="font-[family-name:var(--font-display)] text-xl text-[#E9E6DF]">
                    {cap.index} · {cap.title}
                  </h3>
                  <p className="text-sm text-[#E9E6DF]/72">{cap.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="journey" className="border-t border-[#E9E6DF]/14 pt-14 space-y-8">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#A8B5A0]">
              05 / Professional Journey
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {JOURNEY.map((item) => (
                <div key={item.title} className="border-t border-[#E9E6DF]/20 pt-4 space-y-2">
                  <p className="font-[family-name:var(--font-mono)] text-xs text-[#A8B5A0]">{item.period}</p>
                  <h3 className="font-[family-name:var(--font-display)] text-xl">{item.title}</h3>
                  <p className="text-sm text-[#E9E6DF]/70">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="journal" className="border-t border-[#E9E6DF]/14 pt-14 space-y-8">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#A8B5A0]">
              06 / Engineering Journal
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {recentArticles.slice(0, 3).map((post) => (
                <Link
                  key={post.slug}
                  href={`/writing/${post.slug}`}
                  className="card-interactive rounded-xl border border-[#E9E6DF]/14 bg-[#15171B] p-6 space-y-2 hover:border-[#A8B5A0]/50"
                >
                  <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[#A8B5A0]">
                    {post.category}
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-xl">{post.title}</h3>
                </Link>
              ))}
            </div>
          </section>

          <section id="closing" className="border-t border-[#E9E6DF]/14 pt-14 space-y-6">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#A8B5A0]">
              07 / Opportunities
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl tracking-tight">
              Let&apos;s build something measurable.
            </h2>
            <p className="max-w-xl text-[#E9E6DF]/75">{SITE.availability}</p>
            <Link
              href="/contact"
              className="btn-press inline-flex items-center gap-2 rounded-full bg-[#E9E6DF] px-6 py-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#08090B]"
            >
              Get in touch <ArrowUpRight className="h-4 w-4 shrink-0" />
            </Link>
          </section>
        </div>
      </main>
    );
  }

  const weights = CHAPTERS.map((_, i) => chapterWeight(storyS, i, CHAPTERS.length));

  return (
    <main id="main-content" className="relative bg-[#08090B]">
      {/* Scroll Track: 960svh for unhurried plateau-paced 7-chapter scrubbing */}
      <div ref={trackRef} className="relative h-[960svh]">
        {/* Sticky 100dvh Stage */}
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#08090B]">
          {/* Ambrel + Renaissance Canvas */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full pointer-events-none"
          />

          {/* Subtle Pause / Play Motion Control (WCAG 2.2.2) */}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play ambient canvas motion" : "Pause ambient canvas motion"}
            className="btn-press absolute bottom-4 start-[clamp(20px,3vw,44px)] z-30 inline-flex items-center gap-2 rounded-full border border-[#E9E6DF]/20 bg-[#08090B]/85 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[#E9E6DF]/75 hover:border-[#E9E6DF]/50 hover:text-[#E9E6DF]"
          >
            {paused ? <Play className="h-3 w-3 shrink-0" /> : <Pause className="h-3 w-3 shrink-0" />}
            <span className="hidden sm:inline">{paused ? "Resume" : "Pause"}</span>
          </button>

          {/* Mobile Chapter Indicator */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute bottom-4 end-[clamp(20px,3vw,44px)] z-30 rounded-full border border-[#E9E6DF]/16 bg-[#08090B]/85 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] text-[#A8B5A0]"
          >
            {CHAPTERS[activeChapter]?.index ?? "01"} / 07
          </div>

          {/* Right Chapter Rail (compositor-only scaleX + opacity, zero layout shift) */}
          <nav
            aria-label="Story chapters"
            className="absolute end-[clamp(16px,2.5vw,36px)] top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-end gap-2.5"
          >
            {CHAPTERS.map((ch, i) => {
              const isActive = activeChapter === i;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpToChapter(i)}
                  aria-current={isActive ? "step" : undefined}
                  className={`group flex items-center gap-2.5 py-1 text-end font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] transition-[color] duration-200 ${
                    isActive ? "text-[#E9E6DF]" : "text-[#E9E6DF]/40 hover:text-[#E9E6DF]/80"
                  }`}
                >
                  <span
                    className={`transition-[opacity] duration-200 ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {ch.label}
                  </span>
                  <span
                    style={{
                      transform: `scaleX(${isActive ? 1 : 0.42})`,
                      transformOrigin: "right center",
                    }}
                    className={`inline-block h-px w-7 transition-[transform,background-color] duration-200 ease-[var(--ease-out)] ${
                      isActive ? "bg-[#A8B5A0]" : "bg-[#E9E6DF]/40 group-hover:bg-[#E9E6DF]/75"
                    }`}
                  />
                  <span>{ch.index}</span>
                </button>
              );
            })}
          </nav>

          {/* CHAPTER 1: IDENTITY */}
          <section
            id="identity"
            aria-hidden={weights[0] < 0.05}
            style={{
              opacity: weights[0],
              pointerEvents: weights[0] > 0.35 ? "auto" : "none",
            }}
            className="absolute inset-0 flex flex-col justify-between px-[clamp(20px,4vw,64px)] lg:pe-44 pt-20 sm:pt-24 pb-16 md:pb-20"
          >
            <div className="hero-stagger-1 max-w-md space-y-2.5">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
                01 / Identity · {SITE.domain}
              </p>
              <p className="text-sm md:text-base text-[#E9E6DF]/80 leading-relaxed">
                {SITE.positioning}. Designing causal machine learning engines, hybrid RAG systems, and resilient full-stack products.
              </p>
            </div>

            {/* Scroll Cue (Renaissance Film reference) */}
            <div
              aria-hidden="true"
              className="hidden md:flex flex-col items-center gap-2 self-end mr-12"
            >
              <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#E9E6DF]/65">
                scroll
              </span>
              <span className="scroll-cue-line block h-11 w-px bg-[#E9E6DF]/70" />
            </div>

            <div className="space-y-4">
              <div className="overflow-hidden pb-[0.08em]">
                <h1
                  style={{
                    transform: `translateY(${(1 - weights[0]) * 105}%)`,
                  }}
                  className="hero-stagger-2 font-[family-name:var(--font-display)] text-[clamp(2.75rem,8.5vw,7.25rem)] font-medium leading-[0.9] tracking-[-0.03em] text-[#E9E6DF]"
                >
                  Charan <span className="italic font-normal text-[#A8B5A0]">Tej</span>
                </h1>
              </div>
              <div className="hero-stagger-3 flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  tabIndex={weights[0] > 0.35 ? 0 : -1}
                  className="btn-press inline-flex items-center gap-2 rounded-full bg-[#E9E6DF] px-5 py-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#08090B] hover:bg-[#A8B5A0]"
                >
                  View Case Studies <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
                <Link
                  href="/resume"
                  tabIndex={weights[0] > 0.35 ? 0 : -1}
                  className="btn-press inline-flex items-center gap-2 rounded-full border border-[#E9E6DF]/30 bg-[#08090B]/65 px-5 py-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[#E9E6DF] hover:border-[#E9E6DF]"
                >
                  Resume
                </Link>
              </div>
            </div>
          </section>

          {/* CHAPTER 2: PHILOSOPHY */}
          <section
            id="philosophy"
            aria-hidden={weights[1] < 0.05}
            style={{
              opacity: weights[1],
              pointerEvents: weights[1] > 0.35 ? "auto" : "none",
            }}
            className="absolute inset-0 flex flex-col justify-between px-[clamp(20px,4vw,64px)] lg:pe-44 pt-20 sm:pt-24 pb-16 md:pb-20"
          >
            <div className="max-w-lg space-y-2.5">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
                02 / Engineering Philosophy
              </p>
              <p className="text-sm md:text-base text-[#E9E6DF]/80 leading-relaxed">
                Step back from the hype. Good engineering separates causal signal from noise, tests against temporal leakage, and never overstates what a prototype has earned.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3 max-w-4xl">
              <div className="border-t border-[#E9E6DF]/25 pt-3">
                <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#A8B5A0]">I · FIRST PRINCIPLES</p>
                <p className="mt-1 text-xs sm:text-sm text-[#E9E6DF]/80">
                  Frame the decision boundary and failure modes before choosing a model family.
                </p>
              </div>
              <div className="border-t border-[#E9E6DF]/25 pt-3">
                <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#A8B5A0]">II · HONEST EVIDENCE</p>
                <p className="mt-1 text-xs sm:text-sm text-[#E9E6DF]/80">
                  Distinguish offline benchmarks from production outcomes with reproducible artifacts.
                </p>
              </div>
              <div className="border-t border-[#E9E6DF]/25 pt-3">
                <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#A8B5A0]">III · END-TO-END CRAFT</p>
                <p className="mt-1 text-xs sm:text-sm text-[#E9E6DF]/80">
                  Own the pipeline from data contract and API latency to accessible user interfaces.
                </p>
              </div>
            </div>

            <div className="overflow-hidden pb-[0.08em]">
              <h2
                style={{ transform: `translateY(${(1 - weights[1]) * 105}%)` }}
                className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,6.5vw,5.5rem)] font-medium leading-[0.94] tracking-[-0.03em] text-[#E9E6DF]"
              >
                Rigor Over <span className="italic font-normal text-[#A8B5A0]">Spectacle</span>
              </h2>
            </div>
          </section>

          {/* CHAPTER 3: SELECTED PROJECTS */}
          <section
            id="selected-work"
            aria-hidden={weights[2] < 0.05}
            style={{
              opacity: weights[2],
              pointerEvents: weights[2] > 0.35 ? "auto" : "none",
            }}
            className="absolute inset-0 flex flex-col justify-between px-[clamp(20px,4vw,64px)] lg:pe-44 pt-20 sm:pt-24 pb-16 md:pb-20"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="min-w-0 max-w-md space-y-1.5">
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
                  03 / Selected Projects
                </p>
                <p className="hidden sm:block text-sm text-[#E9E6DF]/75">
                  Three flagship systems spanning causal AI, fraud risk modeling, and trust-first event commerce.
                </p>
              </div>
              <Link
                href="/projects"
                tabIndex={weights[2] > 0.35 ? 0 : -1}
                className="shrink-0 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#A8B5A0] hover:text-[#E9E6DF] transition-[color] duration-200"
              >
                Directory (6 Projects) →
              </Link>
            </div>

            <div className="grid gap-3 sm:gap-4 md:grid-cols-3 max-w-5xl">
              {featuredProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
                  tabIndex={weights[2] > 0.35 ? 0 : -1}
                  className="card-interactive group rounded-xl border border-[#E9E6DF]/18 bg-[#15171B]/90 p-4 sm:p-5 space-y-1.5 sm:space-y-2.5 hover:border-[#A8B5A0]/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-[#A8B5A0]">
                      {proj.status}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#E9E6DF]/50 group-hover:text-[#E9E6DF]" />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#E9E6DF]">
                    {proj.name}
                  </h3>
                  <p className="text-xs md:text-sm text-[#E9E6DF]/70 line-clamp-2">
                    {proj.tagline}
                  </p>
                </Link>
              ))}
            </div>

            <div className="overflow-hidden pb-[0.08em]">
              <h2
                style={{ transform: `translateY(${(1 - weights[2]) * 105}%)` }}
                className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,6vw,5rem)] font-medium leading-[0.94] tracking-[-0.03em] text-[#E9E6DF]"
              >
                Selected <span className="italic font-normal text-[#A8B5A0]">Systems</span>
              </h2>
            </div>
          </section>

          {/* CHAPTER 4: TECHNICAL CAPABILITIES */}
          <section
            id="capabilities"
            aria-hidden={weights[3] < 0.05}
            style={{
              opacity: weights[3],
              pointerEvents: weights[3] > 0.35 ? "auto" : "none",
            }}
            className="absolute inset-0 flex flex-col justify-between px-[clamp(20px,4vw,64px)] lg:pe-44 pt-20 sm:pt-24 pb-16 md:pb-20"
          >
            <div className="max-w-lg space-y-1.5">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
                04 / Technical Capabilities
              </p>
              <p className="hidden sm:block text-sm text-[#E9E6DF]/75">
                Full-stack execution grounded in statistical modeling, retrieval engineering, and edge resilience.
              </p>
            </div>

            <div className="grid gap-3 sm:gap-3.5 sm:grid-cols-2 max-w-4xl">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.id}
                  className="rounded-xl border border-[#E9E6DF]/16 bg-[#15171B]/88 p-3.5 sm:p-5 space-y-1"
                >
                  <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#A8B5A0]">
                    {cap.index} · {cap.title}
                  </p>
                  <p className="text-xs md:text-sm text-[#E9E6DF]/75 leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {cap.summary}
                  </p>
                </div>
              ))}
            </div>

            <div className="overflow-hidden pb-[0.08em]">
              <h2
                style={{ transform: `translateY(${(1 - weights[3]) * 105}%)` }}
                className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,6vw,5rem)] font-medium leading-[0.94] tracking-[-0.03em] text-[#E9E6DF]"
              >
                Stack &amp; <span className="italic font-normal text-[#A8B5A0]">Depth</span>
              </h2>
            </div>
          </section>

          {/* CHAPTER 5: PROFESSIONAL JOURNEY */}
          <section
            id="journey"
            aria-hidden={weights[4] < 0.05}
            style={{
              opacity: weights[4],
              pointerEvents: weights[4] > 0.35 ? "auto" : "none",
            }}
            className="absolute inset-0 flex flex-col justify-between px-[clamp(20px,4vw,64px)] lg:pe-44 pt-20 sm:pt-24 pb-16 md:pb-20"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="min-w-0 max-w-lg space-y-1.5">
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
                  05 / Professional Journey
                </p>
                <p className="hidden sm:block text-sm text-[#E9E6DF]/75">
                  Education, independent research builds, and open-source engineering milestones.
                </p>
              </div>
              <Link
                href="/about"
                tabIndex={weights[4] > 0.35 ? 0 : -1}
                className="shrink-0 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#A8B5A0] hover:text-[#E9E6DF] transition-[color] duration-200"
              >
                Full Background →
              </Link>
            </div>

            <div className="grid gap-4 md:gap-5 md:grid-cols-3 max-w-5xl">
              {JOURNEY.map((item) => (
                <div key={item.title} className="border-t border-[#E9E6DF]/25 pt-3 sm:pt-4 space-y-1.5">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#A8B5A0]">
                    {item.period}
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl text-[#E9E6DF]">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-[#E9E6DF]/72 leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="overflow-hidden pb-[0.08em]">
              <h2
                style={{ transform: `translateY(${(1 - weights[4]) * 105}%)` }}
                className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,6vw,5rem)] font-medium leading-[0.94] tracking-[-0.03em] text-[#E9E6DF]"
              >
                The <span className="italic font-normal text-[#A8B5A0]">Trajectory</span>
              </h2>
            </div>
          </section>

          {/* CHAPTER 6: ENGINEERING JOURNAL */}
          <section
            id="journal"
            aria-hidden={weights[5] < 0.05}
            style={{
              opacity: weights[5],
              pointerEvents: weights[5] > 0.35 ? "auto" : "none",
            }}
            className="absolute inset-0 flex flex-col justify-between px-[clamp(20px,4vw,64px)] lg:pe-44 pt-20 sm:pt-24 pb-16 md:pb-20"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="min-w-0 max-w-lg space-y-1.5">
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
                  06 / Engineering Journal
                </p>
                <p className="hidden sm:block text-sm text-[#E9E6DF]/75">
                  Technical notes on causal inference, temporal validation, hybrid RAG, and offline-first systems.
                </p>
              </div>
              <Link
                href="/writing"
                tabIndex={weights[5] > 0.35 ? 0 : -1}
                className="shrink-0 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#A8B5A0] hover:text-[#E9E6DF] transition-[color] duration-200"
              >
                All Articles →
              </Link>
            </div>

            <div className="grid gap-3 sm:gap-4 md:grid-cols-3 max-w-5xl">
              {recentArticles.slice(0, 3).map((post) => (
                <Link
                  key={post.slug}
                  href={`/writing/${post.slug}`}
                  tabIndex={weights[5] > 0.35 ? 0 : -1}
                  className="card-interactive group rounded-xl border border-[#E9E6DF]/16 bg-[#15171B]/90 p-4 sm:p-5 space-y-1.5 sm:space-y-2.5 hover:border-[#A8B5A0]/60"
                >
                  <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-[#A8B5A0] truncate">
                    {post.category} · {post.readingTime}
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-base sm:text-xl text-[#E9E6DF] group-hover:text-[#A8B5A0] transition-[color] duration-200">
                    {post.title}
                  </h3>
                  <p className="hidden sm:block text-xs text-[#E9E6DF]/65 line-clamp-2">
                    {post.description}
                  </p>
                </Link>
              ))}
            </div>

            <div className="overflow-hidden pb-[0.08em]">
              <h2
                style={{ transform: `translateY(${(1 - weights[5]) * 105}%)` }}
                className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,6vw,5rem)] font-medium leading-[0.94] tracking-[-0.03em] text-[#E9E6DF]"
              >
                Written in <span className="italic font-normal text-[#A8B5A0]">Public</span>
              </h2>
            </div>
          </section>

          {/* CHAPTER 7: CLOSING */}
          <section
            id="closing"
            aria-hidden={weights[6] < 0.05}
            style={{
              opacity: weights[6],
              pointerEvents: weights[6] > 0.35 ? "auto" : "none",
            }}
            className="absolute inset-0 flex flex-col justify-between px-[clamp(20px,4vw,64px)] lg:pe-44 pt-20 sm:pt-24 pb-16 md:pb-20"
          >
            <div className="max-w-xl space-y-3">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
                07 / Closing &amp; Opportunities
              </p>
              <p className="text-base md:text-lg text-[#E9E6DF]/80 leading-relaxed">
                {SITE.availability}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                tabIndex={weights[6] > 0.35 ? 0 : -1}
                className="btn-press inline-flex items-center gap-2 rounded-full bg-[#E9E6DF] px-6 py-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#08090B] hover:bg-[#A8B5A0]"
              >
                Start a Conversation <ArrowUpRight className="h-4 w-4 shrink-0" />
              </Link>
              <Link
                href="/resume"
                tabIndex={weights[6] > 0.35 ? 0 : -1}
                className="btn-press inline-flex items-center gap-2 rounded-full border border-[#E9E6DF]/35 bg-[#15171B]/80 px-6 py-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#E9E6DF] hover:border-[#E9E6DF]"
              >
                View &amp; Download Resume
              </Link>
            </div>

            <div className="overflow-hidden pb-[0.08em]">
              <h2
                style={{ transform: `translateY(${(1 - weights[6]) * 105}%)` }}
                className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,7vw,6rem)] font-medium leading-[0.92] tracking-[-0.03em] text-[#E9E6DF]"
              >
                Let&apos;s Build <span className="italic font-normal text-[#A8B5A0]">Next</span>
              </h2>
            </div>
          </section>
        </div>
      </div>

      {/* Grounded Editorial Index Band after the scroll track (Renaissance Film "After the film" pattern) */}
      <section className="relative z-10 border-t border-[#E9E6DF]/14 bg-[#08090B] py-20 px-[clamp(20px,3vw,44px)]">
        <div className="mx-auto max-w-6xl grid gap-10 md:grid-cols-12 items-start">
          <div className="md:col-span-5 space-y-3">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#A8B5A0]">
              Quick Directory
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-[#E9E6DF]">
              Explore every layer of the portfolio.
            </h2>
            <p className="text-sm text-[#E9E6DF]/70 leading-relaxed">
              Dive directly into full engineering case studies, MDX technical articles, or download a formatted PDF resume.
            </p>
          </div>
          <div className="md:col-span-7 grid gap-4 sm:grid-cols-2">
            {[
              { href: "/projects", title: "All 6 Case Studies", desc: "IncrementIQ, FraudShield, EcoScholar, Utsav, Practix / Dentara, Setu" },
              { href: "/writing", title: "Technical Writing", desc: "MDX articles across AI/ML, GenAI, Full-Stack, Systems & Product" },
              { href: "/about", title: "About & Philosophy", desc: "Engineering approach, stack matrix, and working principles" },
              { href: "/resume", title: "Resume & PDF", desc: "Recruiter-ready summary with direct PDF download" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="card-interactive group rounded-xl border border-[#E9E6DF]/14 bg-[#15171B] p-5 space-y-1.5 hover:border-[#A8B5A0]/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-display)] text-lg text-[#E9E6DF]">
                    {item.title}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A8B5A0] transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="text-xs text-[#E9E6DF]/65">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

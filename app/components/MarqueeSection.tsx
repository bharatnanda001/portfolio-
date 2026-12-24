'use client';

import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Search, CheckCircle2, Sparkles, GitBranch, MapPin } from 'lucide-react';

interface GalleryItem {
  id: string;
  domain: string;
  eyebrow: string;
  title: string;
  description: string;
  spanClass: string;
  glowColor: string;
  href: string;
  renderPage: () => React.ReactNode;
}

function BrowserFrame({
  domain,
  children,
}: {
  domain: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative w-full h-full rounded-2xl border border-white/10 bg-[#0A0A0D] overflow-hidden flex flex-col shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
      {/* Browser Top Chrome */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.08] bg-zinc-950/95 shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-500/80" />
          <span className="w-2 h-2 rounded-full bg-amber-400/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
        </div>
        <div className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-[9px] font-mono text-zinc-400 truncate max-w-[160px]">
          {domain}
        </div>
        <span className="w-6" />
      </div>
      {/* Page Canvas */}
      <div className="relative flex-1 overflow-hidden p-3 sm:p-3.5">{children}</div>
    </div>
  );
}

const galleryItems: GalleryItem[] = [
  {
    id: 'interview-platform',
    domain: 'interviewexplainer.com',
    eyebrow: 'Production Platform • 1L+ Visitors',
    title: 'AI Interview Intelligence',
    description:
      'Edge-cached Next.js & Spring Boot platform accelerated with a frontend Bloom filter.',
    spanClass: 'md:col-span-7',
    glowColor: 'rgba(59, 130, 246, 0.16)',
    href: '#projects',
    renderPage: () => (
      <div className="h-full flex flex-col gap-2.5 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.16),transparent_60%)]">
        {/* Mini Website Navbar */}
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-sm bg-blue-500" />
            <span className="text-[10px] font-semibold text-white">InterviewExplainer</span>
          </div>
          <div className="flex items-center gap-2 text-[9px] text-zinc-400">
            <span>DSA</span>
            <span>System Design</span>
            <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
              1L+ Users
            </span>
          </div>
        </div>

        {/* Website Hero + Search Bar */}
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-white">Master Technical Interviews</span>
            <span className="text-[9px] font-mono text-emerald-400">Cloudflare Edge</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5">
            <span className="inline-flex items-center gap-1.5 text-[9px] text-zinc-400">
              <Search className="w-2.5 h-2.5 text-blue-400" />
              Search 500+ system design &amp; coding topics...
            </span>
            <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300">
              O(1) Bloom
            </span>
          </div>
        </div>

        {/* Website Content Cards */}
        <div className="grid grid-cols-3 gap-2 flex-1">
          {[
            { tag: 'Backend', title: 'Consistent Hashing', color: 'border-blue-400/25 bg-blue-500/10' },
            { tag: 'AI / LLM', title: 'RAG Architectures', color: 'border-indigo-400/25 bg-indigo-500/10' },
            { tag: 'Scale', title: 'Redis Rate Limiter', color: 'border-cyan-400/25 bg-cyan-500/10' },
          ].map((c) => (
            <div key={c.title} className={`rounded-xl border p-2 flex flex-col justify-between ${c.color}`}>
              <span className="text-[8px] font-mono uppercase text-zinc-300">{c.tag}</span>
              <span className="text-[10px] font-semibold text-white leading-tight">{c.title}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'fleet-telemetry',
    domain: 'logroute.ai',
    eyebrow: 'Real-Time Telematics',
    title: 'ELD & Route Compliance',
    description:
      '49 CFR Part 395 trip planning with WebSocket sync and Redis TTL caching.',
    spanClass: 'md:col-span-5',
    glowColor: 'rgba(16, 185, 129, 0.16)',
    href: '#projects',
    renderPage: () => (
      <div className="h-full flex flex-col gap-2.5 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.16),transparent_60%)]">
        {/* Dispatch Header */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-white inline-flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-emerald-400" />
            Driver HOS Timeline
          </span>
          <span className="text-[8px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
            49 CFR Compliant
          </span>
        </div>

        {/* 24-Hour Duty Timeline Bar */}
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 flex flex-col gap-1.5">
          <div className="flex justify-between text-[8px] font-mono text-zinc-500">
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>24:00</span>
          </div>
          <div className="h-5 rounded-lg bg-zinc-900 border border-white/10 overflow-hidden flex">
            <div className="w-[22%] bg-zinc-700/70 border-r border-white/10" title="Off Duty" />
            <div className="w-[38%] bg-emerald-500/70 border-r border-white/10" title="Driving" />
            <div className="w-[15%] bg-amber-500/60 border-r border-white/10" title="On Duty" />
            <div className="w-[25%] bg-indigo-500/50" title="Sleeper" />
          </div>
        </div>

        {/* Telemetry Metrics */}
        <div className="grid grid-cols-2 gap-2 flex-1">
          <div className="rounded-xl border border-white/10 bg-black/40 p-2 flex flex-col justify-between">
            <span className="text-[8px] text-zinc-400 uppercase">Drive Remaining</span>
            <span className="text-sm font-bold text-emerald-300">07h 45m</span>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/40 p-2 flex flex-col justify-between">
            <span className="text-[8px] text-zinc-400 uppercase">Export Log</span>
            <span className="text-[10px] font-mono text-white">Form 395.8 PDF ↓</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'neural-vector',
    domain: 'resume-ats.ai',
    eyebrow: 'Semantic NLP',
    title: 'Vector Search & Scoring',
    description:
      'Weighted ATS resume evaluation and compound skill-gap detection.',
    spanClass: 'md:col-span-4',
    glowColor: 'rgba(6, 182, 212, 0.16)',
    href: '#projects',
    renderPage: () => (
      <div className="h-full flex flex-col gap-2 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.16),transparent_60%)]">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-white">ATS Score Report</span>
          <span className="text-xs font-black text-cyan-300">94%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
        </div>
        <div className="grid grid-cols-2 gap-1.5 mt-1 flex-1">
          <div className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 p-2">
            <span className="text-[8px] text-cyan-300 block">Matched</span>
            <span className="text-[10px] font-semibold text-white">FastAPI · React</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
            <span className="text-[8px] text-zinc-400 block">AI Action</span>
            <span className="text-[10px] font-semibold text-white">Cover Letter ✓</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'media-ai',
    domain: 'moviemint.app',
    eyebrow: 'ML Recommender',
    title: 'Adaptive Discovery Engine',
    description:
      'TF-IDF + Cosine Similarity filtering paired with conversational AI.',
    spanClass: 'md:col-span-4',
    glowColor: 'rgba(244, 63, 94, 0.16)',
    href: '#projects',
    renderPage: () => (
      <div className="h-full flex flex-col gap-2 bg-[radial-gradient(circle_at_top_right,rgba(244,63,94,0.16),transparent_60%)]">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-white">For You · TMDB Live</span>
          <span className="text-[8px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-400/30">
            98% Match
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 flex-1">
          {['Sci-Fi', 'Thriller', 'Noir'].map((genre, i) => (
            <div
              key={genre}
              className="rounded-lg border border-white/10 bg-gradient-to-b from-rose-500/15 to-black/60 p-2 flex flex-col justify-end"
            >
              <span className="text-[8px] text-rose-300 font-mono">0{i + 1}</span>
              <span className="text-[9px] font-semibold text-white">{genre}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'rag-pipelines',
    domain: 'quizgen.ai',
    eyebrow: 'Generative AI',
    title: 'Adaptive Quiz & RAG UI',
    description:
      'Turns PDF/PPTX decks into structured quizzes with resilient LLM fallbacks.',
    spanClass: 'md:col-span-4',
    glowColor: 'rgba(168, 85, 247, 0.16)',
    href: '#projects',
    renderPage: () => (
      <div className="h-full flex flex-col gap-2 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.16),transparent_60%)]">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-white inline-flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-purple-400" />
            Lecture.pptx → Quiz
          </span>
          <span className="text-[8px] font-mono text-purple-300">KeyBERT</span>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2 flex flex-col gap-1.5 flex-1">
          <span className="text-[9px] text-zinc-300">Q1. What reduces vector lookup latency?</span>
          <div className="flex items-center justify-between rounded bg-purple-500/20 border border-purple-400/30 px-2 py-1">
            <span className="text-[9px] text-white">FAISS HNSW Index</span>
            <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />
          </div>
        </div>
      </div>
    ),
  },
];

function GalleryCard({ item, index }: { item: GalleryItem; index: number }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y - rect.height / 2) / (rect.height / 2)) * -3;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 3;
    setTilt({
      rx,
      ry,
      mx: (x / rect.width) * 100,
      my: (y / rect.height) * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, hovered: false }));
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={item.spanClass}
      style={{ perspective: 1000 }}
    >
      <a
        ref={cardRef}
        href={item.href}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: prefersReducedMotion
            ? undefined
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.hovered ? 1.01 : 1})`,
          transition: tilt.hovered ? 'transform 0.15s ease-out' : 'transform 0.45s ease-out',
        }}
        className="group relative flex flex-col justify-between w-full h-full rounded-3xl border border-white/[0.08] bg-zinc-950/90 hover:border-white/20 p-4 sm:p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden gap-4"
      >
        {/* Cursor-Following Specular Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.hovered ? 1 : 0,
            background: `radial-gradient(380px circle at ${tilt.mx}% ${tilt.my}%, ${item.glowColor}, transparent 70%)`,
          }}
        />

        {/* Website Page Preview */}
        <div className="relative z-10 h-[190px] sm:h-[210px]">
          <BrowserFrame domain={item.domain}>{item.renderPage()}</BrowserFrame>
        </div>

        {/* Card Footer Caption */}
        <div className="relative z-10 flex items-end justify-between gap-3 px-1">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
              {item.eyebrow}
            </span>
            <h3 className="font-[var(--font-inter)] mt-1 text-base sm:text-lg font-semibold tracking-tight text-white">
              {item.title}
            </h3>
            <p className="font-[var(--font-inter)] mt-0.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
              {item.description}
            </p>
          </div>

          <span className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 group-hover:text-white group-hover:border-white/30 transition-colors">
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </a>
    </motion.div>
  );
}

export default function MarqueeSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Website Page & Systems Gallery"
      className="relative bg-[#0C0C0C] py-20 sm:py-28 px-4 sm:px-6 md:px-10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[280px] rounded-full bg-gradient-to-r from-blue-600/10 via-indigo-500/10 to-purple-600/10 blur-[120px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14"
        >
          <div>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-400">
              Web Interfaces &amp; Product UI
            </span>
            <h2 className="font-[var(--font-inter)] mt-4 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
              Engineered for clarity &amp; scale.
            </h2>
          </div>

          <p className="font-[var(--font-inter)] text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
            Live web applications, real-time dashboards, and cloud-native interfaces built for production.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {galleryItems.map((item, index) => (
            <GalleryCard key={item.id} item={item} index={index} />
          ))}

          {/* Full-Width Panoramic Cloud Deployment Console Page */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-12"
          >
            <a
              href="#skills"
              className="group relative grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-950/90 hover:border-white/20 p-5 sm:p-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_20px_50px_rgba(0,0,0,0.6)] transition-colors duration-300"
            >
              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                <div>
                  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-widest text-amber-300/90">
                    Cloud &amp; DevOps Infrastructure
                  </span>
                  <h3 className="font-[var(--font-inter)] mt-4 text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    Zero-Downtime Production Delivery
                  </h3>
                  <p className="font-[var(--font-inter)] mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Containerized microservices, automated GitHub Actions CI/CD, Cloudflare edge routing, and observability built for global traffic.
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-300 group-hover:text-white transition-colors">
                  <span>Explore Technical Stack</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              <div className="lg:col-span-7 h-[200px] sm:h-[220px]">
                <BrowserFrame domain="deploy.bharatnanda.dev">
                  <div className="h-full flex flex-col justify-between gap-2.5 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.12),transparent_60%)]">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-white">
                        <GitBranch className="w-3 h-3 text-blue-400" />
                        Production Pipeline · main
                      </span>
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                        All Checks Passed
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {[
                        { svc: 'interviewexplainer.com', env: 'Cloudflare Edge', time: '14s' },
                        { svc: 'logroute-ai-api', env: 'Vercel Serverless', time: '21s' },
                        { svc: 'alfina-erp-docker', env: 'GitHub Actions', time: '38s' },
                      ].map((row) => (
                        <div
                          key={row.svc}
                          className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px]"
                        >
                          <span className="font-mono text-white">{row.svc}</span>
                          <span className="text-zinc-400 hidden sm:inline">{row.env}</span>
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-mono">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Ready · {row.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </BrowserFrame>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

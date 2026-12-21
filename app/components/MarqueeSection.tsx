'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ShowcaseTile {
  id: string;
  tag: string;
  title: string;
  metric: string;
  accent: 'blue' | 'emerald' | 'cyan' | 'rose' | 'purple' | 'amber';
  bars: number[];
}

const ACCENT_MAP: Record<
  ShowcaseTile['accent'],
  { glow: string; pill: string; bar: string; dot: string }
> = {
  blue: {
    glow: 'from-blue-600/25 via-indigo-500/10 to-transparent',
    pill: 'border-blue-400/30 bg-blue-500/15 text-blue-300',
    bar: 'bg-gradient-to-t from-blue-600 to-cyan-400',
    dot: 'bg-blue-400',
  },
  emerald: {
    glow: 'from-emerald-600/25 via-teal-500/10 to-transparent',
    pill: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
    bar: 'bg-gradient-to-t from-emerald-600 to-teal-300',
    dot: 'bg-emerald-400',
  },
  cyan: {
    glow: 'from-cyan-500/25 via-sky-500/10 to-transparent',
    pill: 'border-cyan-400/30 bg-cyan-500/15 text-cyan-300',
    bar: 'bg-gradient-to-t from-cyan-600 to-sky-300',
    dot: 'bg-cyan-400',
  },
  rose: {
    glow: 'from-rose-600/25 via-pink-500/10 to-transparent',
    pill: 'border-rose-400/30 bg-rose-500/15 text-rose-300',
    bar: 'bg-gradient-to-t from-rose-600 to-orange-400',
    dot: 'bg-rose-400',
  },
  purple: {
    glow: 'from-purple-600/25 via-fuchsia-500/10 to-transparent',
    pill: 'border-purple-400/30 bg-purple-500/15 text-purple-300',
    bar: 'bg-gradient-to-t from-purple-600 to-fuchsia-400',
    dot: 'bg-purple-400',
  },
  amber: {
    glow: 'from-amber-500/25 via-orange-500/10 to-transparent',
    pill: 'border-amber-400/30 bg-amber-500/15 text-amber-300',
    bar: 'bg-gradient-to-t from-amber-600 to-yellow-300',
    dot: 'bg-amber-400',
  },
};

const row1Base: ShowcaseTile[] = [
  { id: 'ie', tag: 'PRODUCTION', title: 'InterviewExplainer Edge', metric: '1L+ Visitors', accent: 'blue', bars: [45, 70, 58, 88, 95, 76, 92] },
  { id: 'lr', tag: 'TELEMATICS', title: 'LogRoute 49 CFR Engine', metric: 'WebSocket Live', accent: 'emerald', bars: [60, 52, 82, 74, 90, 84, 96] },
  { id: 'ats', tag: 'NLP PIPELINE', title: 'AI Resume Semantic ATS', metric: 'FastAPI + NLP', accent: 'cyan', bars: [38, 65, 79, 68, 86, 92, 80] },
  { id: 'mm', tag: 'ML ENGINE', title: 'Movie Mint TF-IDF', metric: 'Cosine Sim', accent: 'rose', bars: [50, 74, 64, 91, 78, 85, 88] },
  { id: 'qg', tag: 'GEN AI', title: 'Adaptive Quiz Parser', metric: 'spaCy + KeyBERT', accent: 'purple', bars: [42, 68, 84, 72, 95, 81, 89] },
  { id: 'ar', tag: 'OFFLINE RAG', title: 'Arogya Clinical OS', metric: 'Flan-T5 + FAISS', accent: 'cyan', bars: [55, 62, 76, 88, 70, 94, 83] },
];

const row2Base: ShowcaseTile[] = [
  { id: 'ae', tag: 'SAAS ERP', title: 'Alfina Multi-Tenant', metric: 'JWT + RBAC', accent: 'amber', bars: [64, 72, 85, 66, 90, 78, 93] },
  { id: 'cf', tag: 'INFRASTRUCTURE', title: 'Cloudflare + Docker CI/CD', metric: 'GitHub Actions', accent: 'blue', bars: [48, 80, 70, 92, 84, 96, 88] },
  { id: 'rd', tag: 'CACHING', title: 'Redis TTL + Bloom Filter', metric: 'O(1) Lookup', accent: 'emerald', bars: [70, 88, 75, 95, 82, 90, 98] },
  { id: 'pg', tag: 'DATA LAYER', title: 'PostgreSQL + Indexing', metric: 'ACID Queries', accent: 'purple', bars: [52, 66, 82, 77, 89, 84, 91] },
  { id: 'nx', tag: 'FULL STACK', title: 'Next.js + Spring Boot', metric: 'Hybrid Microservices', accent: 'rose', bars: [58, 74, 68, 86, 93, 79, 87] },
  { id: 'fl', tag: 'MOBILE', title: 'Flutter Offline-First', metric: 'Dart + REST', accent: 'amber', bars: [46, 69, 81, 74, 88, 82, 94] },
];

const row1 = [...row1Base, ...row1Base, ...row1Base];
const row2 = [...row2Base, ...row2Base, ...row2Base];

function MarqueeCard({ tile }: { tile: ShowcaseTile }) {
  const style = ACCENT_MAP[tile.accent];
  return (
    <div className="relative w-[260px] h-[170px] sm:w-[340px] sm:h-[220px] md:w-[420px] md:h-[270px] shrink-0 rounded-2xl border border-white/10 bg-zinc-950/95 overflow-hidden p-4 sm:p-5 flex flex-col justify-between shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
      {/* Ambient gradient */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.glow}`}
      />

      {/* Top Chrome */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-widest ${style.pill}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
          {tile.tag}
        </span>
        <span className="text-[10px] sm:text-xs font-mono text-zinc-400">{tile.metric}</span>
      </div>

      {/* Center Mini Bar Visualization */}
      <div className="relative z-10 flex items-end gap-1.5 sm:gap-2 h-14 sm:h-20 px-1">
        {tile.bars.map((height, idx) => (
          <div
            key={idx}
            style={{ height: `${height}%` }}
            className={`flex-1 rounded-t-md opacity-80 ${style.bar}`}
          />
        ))}
      </div>

      {/* Bottom Title */}
      <div className="relative z-10 flex items-center justify-between gap-2 pt-2 border-t border-white/10">
        <span className="font-bold text-xs sm:text-sm md:text-base text-white tracking-tight truncate">
          {tile.title}
        </span>
        <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
          LIVE
        </span>
      </div>
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const currentOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(currentOffset);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#0C0C0C] pt-16 sm:pt-32 md:pt-40 pb-10 overflow-hidden">
      <div className="flex flex-col gap-3">
        {/* Row 1: Moves RIGHT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translateX(${offset - 200}px)`,
            willChange: 'transform',
          }}
        >
          {row1.map((tile, i) => (
            <MarqueeCard key={`r1-${tile.id}-${i}`} tile={tile} />
          ))}
        </div>

        {/* Row 2: Moves LEFT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translateX(${-(offset - 200)}px)`,
            willChange: 'transform',
          }}
        >
          {row2.map((tile, i) => (
            <MarqueeCard key={`r2-${tile.id}-${i}`} tile={tile} />
          ))}
        </div>
      </div>
    </section>
  );
}

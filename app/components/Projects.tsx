'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion';
import { ArrowUpRight, Search, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import FadeIn from './FadeIn';
import { LiveProjectButton } from './Buttons';

type AccentKey = 'blue' | 'emerald' | 'cyan' | 'rose' | 'purple' | 'teal' | 'amber';

interface AccentTheme {
  cardHover: string;
  ambientGlow: string;
  numGradient: string;
  badge: string;
  dot: string;
  liveBtn: string;
  pillHover: string;
  metricCard: string;
  metricStat: string;
  metricBadge: string;
  snippetPill: string;
  snippetIcon: string;
  previewGlow: string;
  previewChip: string;
  previewKicker: string;
}

const ACCENT_THEMES: Record<AccentKey, AccentTheme> = {
  blue: {
    cardHover: 'hover:border-blue-500/50',
    ambientGlow: 'from-blue-600/20 via-indigo-500/10 to-red-500/10',
    numGradient: 'from-blue-400 via-sky-300 to-indigo-400',
    badge: 'bg-blue-500/10 border-blue-400/30 text-blue-300',
    dot: 'bg-blue-400',
    liveBtn:
      'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white border-blue-400/40 shadow-[0_0_20px_rgba(37,99,235,0.35)]',
    pillHover: 'hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-blue-200',
    metricCard: 'bg-gradient-to-br from-blue-500/15 via-zinc-900/80 to-zinc-950 border-blue-500/25',
    metricStat: 'bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent',
    metricBadge: 'text-blue-300 border-blue-400/30 bg-blue-500/10',
    snippetPill: 'bg-blue-500/20 border-blue-400/40 text-blue-300',
    snippetIcon: 'text-blue-400',
    previewGlow: 'bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.28),rgba(99,102,241,0.12)_45%,transparent_75%)]',
    previewChip: 'border-blue-400/25 bg-blue-500/10 text-blue-100',
    previewKicker: 'text-blue-400',
  },
  emerald: {
    cardHover: 'hover:border-emerald-500/50',
    ambientGlow: 'from-emerald-600/20 via-teal-500/10 to-cyan-500/10',
    numGradient: 'from-emerald-400 via-teal-300 to-cyan-300',
    badge: 'bg-emerald-500/10 border-emerald-400/30 text-emerald-300',
    dot: 'bg-emerald-400',
    liveBtn:
      'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white border-emerald-400/40 shadow-[0_0_20px_rgba(16,185,129,0.35)]',
    pillHover: 'hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:text-emerald-200',
    metricCard: 'bg-gradient-to-br from-emerald-500/15 via-zinc-900/80 to-zinc-950 border-emerald-500/25',
    metricStat: 'bg-gradient-to-r from-white via-emerald-200 to-teal-300 bg-clip-text text-transparent',
    metricBadge: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
    snippetPill: 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300',
    snippetIcon: 'text-emerald-400',
    previewGlow: 'bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.28),rgba(20,184,166,0.12)_45%,transparent_75%)]',
    previewChip: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-100',
    previewKicker: 'text-emerald-400',
  },
  cyan: {
    cardHover: 'hover:border-cyan-500/50',
    ambientGlow: 'from-cyan-500/20 via-sky-500/10 to-blue-500/10',
    numGradient: 'from-cyan-300 via-sky-400 to-blue-400',
    badge: 'bg-cyan-500/10 border-cyan-400/30 text-cyan-300',
    dot: 'bg-cyan-400',
    liveBtn:
      'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white border-cyan-400/40 shadow-[0_0_20px_rgba(6,182,212,0.35)]',
    pillHover: 'hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-200',
    metricCard: 'bg-gradient-to-br from-cyan-500/15 via-zinc-900/80 to-zinc-950 border-cyan-500/25',
    metricStat: 'bg-gradient-to-r from-white via-cyan-200 to-sky-300 bg-clip-text text-transparent',
    metricBadge: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/10',
    snippetPill: 'bg-cyan-500/20 border-cyan-400/40 text-cyan-300',
    snippetIcon: 'text-cyan-400',
    previewGlow: 'bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.28),rgba(59,130,246,0.12)_45%,transparent_75%)]',
    previewChip: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-100',
    previewKicker: 'text-cyan-400',
  },
  rose: {
    cardHover: 'hover:border-rose-500/50',
    ambientGlow: 'from-rose-600/20 via-pink-500/10 to-orange-500/10',
    numGradient: 'from-rose-400 via-pink-300 to-orange-300',
    badge: 'bg-rose-500/10 border-rose-400/30 text-rose-300',
    dot: 'bg-rose-400',
    liveBtn:
      'bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white border-rose-400/40 shadow-[0_0_20px_rgba(244,63,94,0.35)]',
    pillHover: 'hover:border-rose-400/50 hover:bg-rose-500/10 hover:text-rose-200',
    metricCard: 'bg-gradient-to-br from-rose-500/15 via-zinc-900/80 to-zinc-950 border-rose-500/25',
    metricStat: 'bg-gradient-to-r from-white via-rose-200 to-orange-300 bg-clip-text text-transparent',
    metricBadge: 'text-rose-300 border-rose-400/30 bg-rose-500/10',
    snippetPill: 'bg-rose-500/20 border-rose-400/40 text-rose-300',
    snippetIcon: 'text-rose-400',
    previewGlow: 'bg-[radial-gradient(circle_at_top_right,rgba(244,63,94,0.28),rgba(249,115,22,0.12)_45%,transparent_75%)]',
    previewChip: 'border-rose-400/25 bg-rose-500/10 text-rose-100',
    previewKicker: 'text-rose-400',
  },
  purple: {
    cardHover: 'hover:border-purple-500/50',
    ambientGlow: 'from-purple-600/20 via-fuchsia-500/10 to-indigo-500/10',
    numGradient: 'from-purple-400 via-fuchsia-300 to-indigo-300',
    badge: 'bg-purple-500/10 border-purple-400/30 text-purple-300',
    dot: 'bg-purple-400',
    liveBtn:
      'bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white border-purple-400/40 shadow-[0_0_20px_rgba(168,85,247,0.35)]',
    pillHover: 'hover:border-purple-400/50 hover:bg-purple-500/10 hover:text-purple-200',
    metricCard: 'bg-gradient-to-br from-purple-500/15 via-zinc-900/80 to-zinc-950 border-purple-500/25',
    metricStat: 'bg-gradient-to-r from-white via-purple-200 to-fuchsia-300 bg-clip-text text-transparent',
    metricBadge: 'text-purple-300 border-purple-400/30 bg-purple-500/10',
    snippetPill: 'bg-purple-500/20 border-purple-400/40 text-purple-300',
    snippetIcon: 'text-purple-400',
    previewGlow: 'bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.28),rgba(217,70,239,0.12)_45%,transparent_75%)]',
    previewChip: 'border-purple-400/25 bg-purple-500/10 text-purple-100',
    previewKicker: 'text-purple-400',
  },
  teal: {
    cardHover: 'hover:border-teal-500/50',
    ambientGlow: 'from-teal-500/20 via-emerald-500/10 to-sky-500/10',
    numGradient: 'from-teal-300 via-emerald-400 to-sky-300',
    badge: 'bg-teal-500/10 border-teal-400/30 text-teal-300',
    dot: 'bg-teal-400',
    liveBtn:
      'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white border-teal-400/40 shadow-[0_0_20px_rgba(20,184,166,0.35)]',
    pillHover: 'hover:border-teal-400/50 hover:bg-teal-500/10 hover:text-teal-200',
    metricCard: 'bg-gradient-to-br from-teal-500/15 via-zinc-900/80 to-zinc-950 border-teal-500/25',
    metricStat: 'bg-gradient-to-r from-white via-teal-200 to-emerald-300 bg-clip-text text-transparent',
    metricBadge: 'text-teal-300 border-teal-400/30 bg-teal-500/10',
    snippetPill: 'bg-teal-500/20 border-teal-400/40 text-teal-300',
    snippetIcon: 'text-teal-400',
    previewGlow: 'bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.28),rgba(16,185,129,0.12)_45%,transparent_75%)]',
    previewChip: 'border-teal-400/25 bg-teal-500/10 text-teal-100',
    previewKicker: 'text-teal-400',
  },
  amber: {
    cardHover: 'hover:border-amber-500/50',
    ambientGlow: 'from-amber-500/20 via-orange-500/10 to-rose-500/10',
    numGradient: 'from-amber-300 via-orange-400 to-rose-300',
    badge: 'bg-amber-500/10 border-amber-400/30 text-amber-300',
    dot: 'bg-amber-400',
    liveBtn:
      'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white border-amber-400/40 shadow-[0_0_20px_rgba(245,158,11,0.35)]',
    pillHover: 'hover:border-amber-400/50 hover:bg-amber-500/10 hover:text-amber-200',
    metricCard: 'bg-gradient-to-br from-amber-500/15 via-zinc-900/80 to-zinc-950 border-amber-500/25',
    metricStat: 'bg-gradient-to-r from-white via-amber-200 to-orange-300 bg-clip-text text-transparent',
    metricBadge: 'text-amber-300 border-amber-400/30 bg-amber-500/10',
    snippetPill: 'bg-amber-500/20 border-amber-400/40 text-amber-300',
    snippetIcon: 'text-amber-400',
    previewGlow: 'bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.28),rgba(249,115,22,0.12)_45%,transparent_75%)]',
    previewChip: 'border-amber-400/25 bg-amber-500/10 text-amber-100',
    previewKicker: 'text-amber-400',
  },
};

interface BentoMetric {
  stat: string;
  subtext: string;
  badge: string;
  pulse?: boolean;
}

interface BentoSnippet {
  title: string;
  pill: string;
  label: string;
  isSearch?: boolean;
}

interface BentoPreview {
  domain: string;
  image?: string;
  kicker: string;
  caption: string;
  highlights: string[];
  highlightDetails?: string[];
}

interface ProjectItem {
  num: string;
  id: string;
  title: string;
  badge: string;
  description: string;
  stack: string[];
  accent: AccentKey;
  githubUrl?: string;
  liveUrl?: string;
  metric: BentoMetric;
  snippet: BentoSnippet;
  preview: BentoPreview;
}

const projects: ProjectItem[] = [
  {
    num: '01',
    id: 'interview-explainer',
    title: 'InterviewExplainer',
    badge: 'Live • Production Platform • 1 Lakh+ Visitors',
    description:
      'Built and operate a high-traffic interview prep platform on Cloudflare serving 1 Lakh+ global visitors (3,000–4,000 daily). Cut redundant search traffic with a frontend Bloom filter and automated zero-downtime Docker deployments.',
    stack: ['Next.js', 'Spring Boot', 'Docker', 'Cloudflare', 'GitHub Actions'],
    accent: 'blue',
    liveUrl: 'https://www.interviewexplainer.com/',
    metric: {
      stat: '1L+',
      subtext: '3,000–4,000 Daily Visitors',
      badge: 'CLOUDFLARE EDGE',
      pulse: true,
    },
    snippet: {
      title: 'Search 500+ interview questions...',
      pill: 'O(1) Lookup',
      label: 'BLOOM FILTER SEARCH',
      isSearch: true,
    },
    preview: {
      domain: 'interviewexplainer.com',
      image: '/marquee/showcase-1.jpg',
      kicker: 'ARCHITECTURE & PREVIEW',
      caption: '1 LAKH+ GLOBAL VISITORS',
      highlights: ['Next.js App Router', 'Spring Boot API', 'Docker + CI/CD'],
    },
  },
  {
    num: '02',
    id: 'logroute-ai',
    title: 'LogRoute AI',
    badge: 'Live • FMCSA-Compliant ELD & Trip Planner',
    description:
      'Solved manual commercial HOS compliance errors by engineering a 49 CFR Part 395 trip-planning engine with live WebSocket telematics and Redis TTL caching. Supports interactive 24-hour duty editing and instant Form 395.8 PDF export.',
    stack: ['Node.js', 'PostgreSQL', 'Redis', 'WebSocket', 'React', 'Vercel'],
    accent: 'emerald',
    githubUrl: 'https://github.com/bharatnanda001/LogRoute-AI-ELD-Trip-Planner',
    liveUrl: 'https://log-route-ai-eld-trip-planner-mhyv-1pooax26z.vercel.app/',
    metric: {
      stat: '49 CFR',
      subtext: 'Part 395 HOS Compliance',
      badge: 'REDIS + WEBSOCKET',
      pulse: true,
    },
    snippet: {
      title: '24h Duty Timeline & DVIR',
      pill: 'PDF Export',
      label: 'FORM 395.8 ENGINE',
    },
    preview: {
      domain: 'log-route-ai.vercel.app',
      image: '/marquee/showcase-2.jpg',
      kicker: 'ARCHITECTURE & PREVIEW',
      caption: 'REAL-TIME ELD TELEMATICS',
      highlights: ['PostgreSQL + Redis TTL', 'WebSocket Live Sync', 'Jest Compliance Suite'],
    },
  },
  {
    num: '03',
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    badge: 'Live • ATS Optimization & Career Insights',
    description:
      'Built a semantic ATS analyzer that fixes generic keyword-matching failures via weighted skill scoring, compound gap detection, and tailored AI cover letters.',
    stack: ['Python', 'FastAPI', 'Vercel', 'Tailwind CSS', 'NLP'],
    accent: 'cyan',
    githubUrl: 'https://github.com/bharatnanda001/AI-Resume-Analyzer',
    liveUrl: 'https://ai-resume-analyzer-delta-orpin.vercel.app/',
    metric: {
      stat: 'ATS',
      subtext: 'Weighted Semantic Score',
      badge: 'FASTAPI + NLP',
      pulse: true,
    },
    snippet: {
      title: 'Compound skill gap analysis',
      pill: 'Real-Time',
      label: 'AI COVER LETTER',
    },
    preview: {
      domain: 'ai-resume-analyzer.vercel.app',
      image: '/marquee/showcase-3.jpg',
      kicker: 'ARCHITECTURE & PREVIEW',
      caption: 'SEMANTIC RESUME ENGINE',
      highlights: ['FastAPI REST Backend', 'Skill Gap Detection', 'Tailored Cover Letters'],
    },
  },
  {
    num: '04',
    id: 'movie-mint',
    title: 'Movie Mint',
    badge: 'Live • AI Recommendation & Streaming Guide',
    description:
      'Solved choice overload in streaming by combining TF-IDF + Cosine Similarity ML filtering with live TMDB metadata and a Gemini conversational recommender.',
    stack: ['Python', 'Flask', 'scikit-learn', 'Gemini API', 'TMDB API', 'Render'],
    accent: 'rose',
    githubUrl: 'https://github.com/bharatnanda001/Movie-mint-',
    liveUrl: 'https://movie-mint.onrender.com/login',
    metric: {
      stat: 'ML',
      subtext: 'TF-IDF + Cosine Similarity',
      badge: 'SCIKIT-LEARN',
      pulse: true,
    },
    snippet: {
      title: 'Ask Gemini for mood picks...',
      pill: 'TMDB Live',
      label: 'AI CONCIERGE',
      isSearch: true,
    },
    preview: {
      domain: 'movie-mint.onrender.com',
      image: '/marquee/showcase-4.jpg',
      kicker: 'ARCHITECTURE & PREVIEW',
      caption: 'ML RECOMMENDATION ENGINE',
      highlights: ['Flask + scikit-learn', 'TMDB Streaming Data', 'Gemini Chat Assistant'],
    },
  },
  {
    num: '05',
    id: 'ai-quiz-generator',
    title: 'AI Quiz Generator',
    badge: 'Live • Adaptive Learning System',
    description:
      'Cut manual study-prep time by turning PDF/PPTX lecture decks into configurable quizzes using OCR fallbacks, spaCy/KeyBERT extraction, and resilient LLM pipelines.',
    stack: ['Python', 'FastAPI', 'React', 'spaCy', 'KeyBERT', 'Gemini API'],
    accent: 'purple',
    githubUrl: 'https://github.com/bharatnanda001/AI-Quiz-Generator-',
    liveUrl: 'https://ai-quiz-generator-henna.vercel.app/',
    metric: {
      stat: 'NLP',
      subtext: 'PDF & PPTX Slide Parser',
      badge: 'SPACY + KEYBERT',
      pulse: true,
    },
    snippet: {
      title: 'Configurable difficulty & count',
      pill: 'PDF / Word',
      label: 'QUOTA FALLBACKS',
    },
    preview: {
      domain: 'ai-quiz-generator.vercel.app',
      image: '/marquee/showcase-5.jpg',
      kicker: 'ARCHITECTURE & PREVIEW',
      caption: 'ADAPTIVE QUIZ PIPELINE',
      highlights: ['OCR Slide Fallback', 'Pydantic Validation', 'PDF & DOCX Export'],
    },
  },
  {
    num: '06',
    id: 'arogya',
    title: 'Arogya',
    badge: 'Privacy-First AI Health OS',
    description:
      'Built a privacy-first clinical RAG assistant that keeps patient memory offline via local Flan-T5 + FAISS vector search with an optional cloud Gemini fallback.',
    stack: ['Python', 'Streamlit', 'Flan-T5', 'FAISS', 'SQLite', 'Docker'],
    accent: 'teal',
    githubUrl: 'https://github.com/bharatnanda001/Arogya-health-care-chatbot',
    metric: {
      stat: 'RAG',
      subtext: 'Offline Flan-T5 + FAISS',
      badge: 'PRIVACY-FIRST',
    },
    snippet: {
      title: 'Longitudinal patient memory',
      pill: 'SQLite',
      label: 'HYBRID CLOUD FALLBACK',
    },
    preview: {
      domain: 'arogya.local',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85',
      kicker: 'ARCHITECTURE & PREVIEW',
      caption: 'OFFLINE CLINICAL RAG',
      highlights: ['FAISS Vector Search', 'Local Flan-T5 Inference', 'Dockerized Pipeline'],
    },
  },
  {
    num: '07',
    id: 'alfina-erp',
    title: 'Alfina ERP',
    badge: 'Quotation Management System',
    description:
      'Streamlined multi-company quotation-to-invoice workflows in production by building automated recurring billing, JWT/RBAC isolation, and CI/CD pipelines.',
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'Docker'],
    accent: 'amber',
    githubUrl: 'https://github.com/bharatnanda001',
    metric: {
      stat: 'ERP',
      subtext: 'Multi-Company Isolation',
      badge: 'JWT + RBAC',
    },
    snippet: {
      title: 'Automated recurring billing',
      pill: 'Cron Jobs',
      label: 'QUOTATION WORKFLOWS',
    },
    preview: {
      domain: 'alfina-erp.internal',
      image: '/marquee/showcase-6.jpg',
      kicker: 'ARCHITECTURE & PREVIEW',
      caption: 'ENTERPRISE BILLING SAAS',
      highlights: ['Node.js + Express', 'MySQL Query Tuning', 'GitHub Actions CI/CD'],
    },
  },
];

function BrowserPreviewTile({
  preview,
  title,
  liveUrl,
  theme,
}: {
  preview: BentoPreview;
  title: string;
  liveUrl?: string;
  theme: AccentTheme;
}) {
  const [imgError, setImgError] = useState(false);
  const [activeLayer, setActiveLayer] = useState(0);
  const showImage = Boolean(preview.image && !imgError);

  return (
    <div className="col-span-1 sm:col-span-3 relative min-h-[200px] sm:min-h-0 h-full rounded-[24px] sm:rounded-[30px] overflow-hidden border border-white/10 bg-zinc-900/80 flex flex-col transition-all duration-300 hover:border-white/25 hover:-translate-y-0.5">
      {/* Minimal Dark Browser Window Chrome with colored macOS dots */}
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-zinc-950/95 shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/85 hover:scale-125 transition-transform" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85 hover:scale-125 transition-transform" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/85 hover:scale-125 transition-transform" />
        </div>
        {liveUrl ? (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] font-mono text-zinc-300 hover:text-white truncate max-w-[160px] sm:max-w-[220px] transition-colors"
            title={`Open ${preview.domain}`}
          >
            {preview.domain} ↗
          </a>
        ) : (
          <span className="text-[10px] font-mono text-zinc-400 truncate max-w-[160px] sm:max-w-[220px]">
            {preview.domain}
          </span>
        )}
        <span className="w-6" />
      </div>

      {/* Browser Viewport */}
      <div className="group/preview relative flex-1 overflow-hidden bg-zinc-950">
        {showImage && preview.image && (
          <Image
            src={preview.image}
            alt={`${title} product preview`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 55vw, 35vw"
            loading="lazy"
            onError={() => setImgError(true)}
            className="object-cover object-center opacity-40 group-hover/preview:opacity-55 group-hover/preview:scale-105 transition-all duration-500"
          />
        )}

        <div className={`relative z-10 w-full h-full p-4 pb-20 sm:p-5 sm:pb-20 flex flex-col justify-start gap-3 ${theme.previewGlow}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[9px] font-mono uppercase tracking-wider text-zinc-300">
                Interactive Stack Inspector
              </span>
            </div>
            <div className="h-1.5 w-10 rounded-full bg-white/25" />
          </div>

          {/* Clickable Architecture Layer Chips */}
          <div className="flex flex-wrap sm:grid sm:grid-cols-3 gap-1.5 sm:gap-2">
            {preview.highlights.map((item, idx) => {
              const isSelected = activeLayer === idx;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActiveLayer(idx)}
                  className={`text-left rounded-xl border px-2.5 py-2 text-[10px] font-medium leading-tight backdrop-blur-md transition-all cursor-pointer ${
                    isSelected
                      ? `${theme.previewChip} ring-1 ring-white/40 scale-[1.02]`
                      : 'border-white/15 bg-black/50 text-zinc-300 hover:text-white hover:border-white/30'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          {/* Active Layer Detail Bar */}
          <div className="rounded-xl border border-white/15 bg-black/60 backdrop-blur-md p-2.5 flex flex-col justify-start gap-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-white">
                {preview.highlights[activeLayer]}
              </span>
              <span className="text-[9px] font-mono text-emerald-400">ACTIVE</span>
            </div>
            <p className="text-[10px] text-zinc-300 leading-snug">
              {preview.highlightDetails?.[activeLayer] ??
                `Inspecting ${preview.highlights[activeLayer]} module inside ${title}.`}
            </p>
          </div>
        </div>

        {/* Minimal Bottom Gradient Overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-black/95 via-black/75 to-transparent p-4 flex flex-col justify-end">
          <span className={`text-[10px] font-semibold uppercase tracking-widest ${theme.previewKicker}`}>
            {preview.kicker}
          </span>
          <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-white">
            {preview.caption}
          </span>
        </div>
      </div>
    </div>
  );
}

const pageFlipVariants = {
  enter: (dir: number) => ({
    rotateY: dir > 0 ? 72 : -72,
    opacity: 0,
    scale: 0.96,
    transformOrigin: dir > 0 ? 'left center' : 'right center',
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: (dir: number) => ({
    rotateY: dir > 0 ? -72 : 72,
    opacity: 0,
    scale: 0.96,
    transformOrigin: dir > 0 ? 'left center' : 'right center',
    transition: { duration: 0.38, ease: [0.4, 0, 1, 1] as const },
  }),
};

function ProjectCard({
  project,
}: {
  project: ProjectItem;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const theme = ACCENT_THEMES[project.accent];

  const cardRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });
  const [query, setQuery] = useState('');
  const [snippetTested, setSnippetTested] = useState(false);
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleCardMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleCardMouseMove}
      onMouseLeave={handleCardMouseLeave}
      className={`relative w-full max-w-6xl mx-auto overflow-hidden rounded-[24px] sm:rounded-[40px] md:rounded-[48px] border border-white/10 bg-zinc-950/95 transition-colors duration-300 ${theme.cardHover} shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_60px_rgba(0,0,0,0.85)] p-5 sm:p-7 md:p-9 flex flex-col`}
    >
      {/* Subtle Book Spine Crease on Left Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-white/[0.04] to-transparent"
      />
        {/* Cursor-Following Spotlight Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(520px circle at ${spotlight.x}px ${spotlight.y}px, rgba(99, 102, 241, 0.12), transparent 65%)`,
          }}
        />

        {/* Subtle Colored Ambient Corner Glow */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br ${theme.ambientGlow} blur-3xl`}
        />

        {/* Top Row */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4 sm:gap-6">
            <span
              className={`font-black text-3xl sm:text-5xl bg-gradient-to-b ${theme.numGradient} bg-clip-text text-transparent leading-none select-none`}
            >
              {project.num}
            </span>
            <div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-2xl sm:rounded-full border px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider sm:tracking-widest mb-1.5 leading-snug ${theme.badge}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${theme.dot} animate-pulse`} />
                <span>{project.badge}</span>
              </span>
              <h3 className="font-black uppercase text-2xl sm:text-4xl text-white tracking-tight leading-none">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 sm:px-5 sm:py-2.5 text-xs font-medium uppercase tracking-widest text-white hover:bg-white/15 hover:scale-105 active:scale-95 transition-all"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-2 sm:px-6 sm:py-2.5 text-xs font-semibold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all ${theme.liveBtn}`}
              >
                <span>Live Site</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Middle Info + Bento Showcase */}
        <div className="relative z-10 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Description & Tech Stack anchored at bottom */}
          <div className="lg:col-span-6 flex flex-col">
            <p className="text-zinc-300 text-sm sm:text-base max-w-xl leading-relaxed">
              {project.description}
            </p>
            <div className="mt-auto pt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => {
                const isSelected = selectedTech === tech;
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setSelectedTech(isSelected ? null : tech)}
                    className={`border rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer hover:-translate-y-0.5 active:scale-95 ${
                      isSelected
                        ? `${theme.snippetPill} ring-1 ring-white/30`
                        : `border-white/15 bg-white/[0.04] text-zinc-200 ${theme.pillHover}`
                    }`}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Two-column Bento Preview Grid (stacks cleanly on mobile) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-5 gap-3 min-h-[260px] lg:min-h-[295px]">
            {/* Top-Left & Bottom-Left Stacked Bento Tiles */}
            <div className="col-span-1 sm:col-span-2 grid grid-cols-1 sm:flex sm:flex-col gap-3 h-full">
              {/* Top-Left Bento Tile: Live Metric */}
              <div
                className={`flex-1 rounded-[24px] sm:rounded-[28px] border p-3.5 sm:p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 ${theme.metricCard}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className={`font-black text-2xl sm:text-3xl leading-none tracking-tight ${theme.metricStat}`}>
                    {project.metric.stat}
                  </span>
                  {project.metric.pulse && (
                    <span className="relative flex h-2.5 w-2.5 mt-1 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-[11px] sm:text-xs text-zinc-200 font-medium leading-snug">
                    {project.metric.subtext}
                  </p>
                  <span
                    className={`inline-block mt-1.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-widest border rounded-full px-2 py-0.5 ${theme.metricBadge}`}
                  >
                    {project.metric.badge}
                  </span>
                </div>
              </div>

              {/* Bottom-Left Bento Tile: Interactive UI Snippet */}
              <div className="flex-1 rounded-[24px] sm:rounded-[28px] bg-zinc-900/75 border border-white/10 p-3.5 sm:p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25">
                {project.snippet.isSearch ? (
                  <div className="flex items-center justify-between gap-1.5 rounded-xl border border-white/15 bg-zinc-950/90 px-2.5 py-1.5 focus-within:border-white/40 transition-colors">
                    <div className="flex items-center gap-1.5 min-w-0 flex-1">
                      <Search className={`w-3 h-3 shrink-0 ${theme.snippetIcon}`} />
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={project.snippet.title}
                        aria-label={project.snippet.label}
                        className="w-full bg-transparent text-base sm:text-[11px] text-zinc-200 placeholder:text-zinc-500 outline-none"
                      />
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-semibold whitespace-nowrap ${theme.snippetPill}`}
                    >
                      {query.trim() ? 'Hit ✓' : project.snippet.pill}
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSnippetTested((v) => !v)}
                    className="w-full flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-zinc-950/90 px-2.5 py-2 hover:border-white/25 transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Sparkles className={`w-3 h-3 shrink-0 ${theme.snippetIcon}`} />
                      <span className="text-[10px] text-zinc-300 truncate">
                        {project.snippet.title}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-semibold whitespace-nowrap ${theme.snippetPill}`}
                    >
                      {snippetTested ? 'Active ✓' : project.snippet.pill}
                    </span>
                  </button>
                )}

                <span className="text-[10px] uppercase tracking-widest font-semibold text-zinc-300">
                  {project.snippet.label}
                </span>
              </div>
            </div>

            {/* Right Large Card: Browser Window Product Preview */}
            <BrowserPreviewTile
              preview={project.preview}
              title={project.title}
              liveUrl={project.liveUrl}
              theme={theme}
            />
          </div>
        </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReducedMotion = useReducedMotion();

  const goToPage = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveIndex(nextIndex);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  return (
    <section
      id="projects"
      className="relative bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 pb-24 px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              Projects
            </h2>
          </FadeIn>

          <FadeIn delay={0.1} y={20}>
            <p className="font-[var(--font-cursive)] italic font-semibold text-lg sm:text-xl md:text-2xl tracking-wide text-[#BBCCD7]/90 mt-4 max-w-2xl transition-all duration-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-blue-400 hover:via-indigo-300 hover:to-red-400 hover:drop-shadow-[0_0_16px_rgba(96,165,250,0.75)] active:scale-[0.99] cursor-pointer">
              Production-ready applications, AI systems, and scalable full-stack software.
            </p>
          </FadeIn>

          <FadeIn delay={0.2} y={15} className="mt-6">
            <LiveProjectButton
              href="https://github.com/bharatnanda001"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>View all on GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </LiveProjectButton>
          </FadeIn>
        </div>

        {/* Page Selector Tabs + Prev/Next Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 sm:pb-0">
            {projects.map((proj, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => goToPage(idx)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-white text-black font-bold shadow-[0_0_16px_rgba(255,255,255,0.25)]'
                      : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-white/25'
                  }`}
                >
                  {proj.num}
                  <span className="hidden md:inline ml-1.5">{proj.title}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project page"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <span className="text-xs font-mono text-zinc-400 px-1.5">
              {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project page"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 3D Page-Flipping Book Stage */}
        <div className="relative" style={{ perspective: 1800 }}>
          {/* Layered Book Page Edges Behind Active Page */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-y-3 -right-2 left-4 rounded-[44px] border border-white/[0.06] bg-zinc-900/40 -z-10"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-y-6 -right-4 left-8 rounded-[44px] border border-white/[0.04] bg-zinc-900/20 -z-20"
          />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={projects[activeIndex].id}
              custom={direction}
              variants={prefersReducedMotion ? undefined : pageFlipVariants}
              initial={prefersReducedMotion ? { opacity: 0 } : 'enter'}
              animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
              exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <ProjectCard project={projects[activeIndex]} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

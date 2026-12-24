'use client';

import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Sparkles, CreditCard, Activity, ShoppingBag, Globe2 } from 'lucide-react';

interface GalleryItem {
  id: string;
  domain: string;
  eyebrow: string;
  title: string;
  description: string;
  spanClass: string;
  glowColor: string;
  renderPage: (reduced: boolean | null) => React.ReactNode;
}

function BrowserFrame({
  domain,
  children,
}: {
  domain: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative w-full h-full rounded-2xl border border-white/10 bg-[#08080B] overflow-hidden flex flex-col shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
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
      <div className="relative flex-1 overflow-hidden p-3 sm:p-4">{children}</div>
    </div>
  );
}

const galleryItems: GalleryItem[] = [
  {
    id: 'nova-studio',
    domain: 'novastudio.design',
    eyebrow: 'Interactive Agency Website',
    title: 'Editorial Motion & Brand Systems',
    description:
      'High-impact hero typography, ambient gradient lighting, and fluid micro-interactions.',
    spanClass: 'md:col-span-7',
    glowColor: 'rgba(99, 102, 241, 0.18)',
    renderPage: (reduced) => (
      <div className="relative h-full flex flex-col justify-between overflow-hidden rounded-xl bg-[#0B0B10] p-3 border border-white/[0.05]">
        {/* Animated Ambient Orb */}
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { x: [0, 18, -10, 0], y: [0, -10, 8, 0], scale: [1, 1.12, 0.96, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-gradient-to-br from-indigo-500/35 via-purple-500/25 to-cyan-400/20 blur-2xl"
        />

        {/* Mini Website Navbar */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-wider uppercase text-white">NOVA®</span>
          <div className="flex items-center gap-3 text-[9px] text-zinc-400">
            <span>Work</span>
            <span>Studio</span>
            <span className="px-2 py-0.5 rounded-full bg-white text-black font-semibold">Start</span>
          </div>
        </div>

        {/* Mini Website Hero */}
        <div className="relative z-10 my-auto">
          <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-indigo-300">
            Digital Flagships 2026
          </span>
          <h4 className="text-sm sm:text-base font-bold tracking-tight text-white leading-tight mt-0.5">
            Crafting interfaces that feel alive.
          </h4>
        </div>

        {/* Animated Ticker Strip */}
        <div className="relative z-10 overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] py-1 px-2">
          <motion.div
            animate={reduced ? undefined : { x: ['0%', '-50%'] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            className="flex gap-4 whitespace-nowrap text-[8px] font-mono uppercase tracking-widest text-zinc-400 w-max"
          >
            <span>Design Systems</span>
            <span>•</span>
            <span>WebGL Motion</span>
            <span>•</span>
            <span>Brand Identity</span>
            <span>•</span>
            <span>Design Systems</span>
            <span>•</span>
            <span>WebGL Motion</span>
            <span>•</span>
            <span>Brand Identity</span>
          </motion.div>
        </div>
      </div>
    ),
  },
  {
    id: 'veloce-fintech',
    domain: 'veloce.finance',
    eyebrow: 'FinTech Web Application',
    title: 'Real-Time Treasury & Cards',
    description:
      'Holographic card previews, live balance updates, and animated spend telemetry.',
    spanClass: 'md:col-span-5',
    glowColor: 'rgba(16, 185, 129, 0.18)',
    renderPage: (reduced) => (
      <div className="relative h-full flex flex-col justify-between gap-2 rounded-xl bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.14),transparent_65%)] p-2.5 border border-white/[0.05]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-white">
            <CreditCard className="w-3 h-3 text-emerald-400" />
            Veloce Metal
          </span>
          <span className="text-[10px] font-mono font-bold text-emerald-300">$148,920</span>
        </div>

        {/* Shimmering Virtual Card */}
        <div className="relative overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black p-3 flex flex-col justify-between h-[78px]">
          <motion.div
            aria-hidden="true"
            animate={reduced ? undefined : { x: ['-120%', '220%'] }}
            transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
          />
          <div className="flex items-center justify-between text-[8px] font-mono text-zinc-400">
            <span>CORPORATE</span>
            <span>•••• 4092</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-white">Global Spend</span>
            <span className="w-4 h-3 rounded-sm bg-gradient-to-r from-emerald-400 to-teal-300 opacity-85" />
          </div>
        </div>

        {/* Animated Mini Bar Chart */}
        <div className="flex items-end gap-1.5 h-7 px-1">
          {[45, 70, 55, 90, 65, 85, 100].map((h, i) => (
            <motion.span
              key={i}
              animate={reduced ? undefined : { height: [`${h * 0.65}%`, `${h}%`, `${h * 0.75}%`] }}
              transition={{ duration: 2.4, delay: i * 0.15, repeat: Infinity, ease: 'easeInOut' }}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-emerald-600/60 to-emerald-400/90"
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'aether-ai',
    domain: 'aether.cloud',
    eyebrow: 'AI Workspace Website',
    title: 'Conversational Command UI',
    description:
      'Command-palette UX with streaming prompts and instant contextual actions.',
    spanClass: 'md:col-span-4',
    glowColor: 'rgba(6, 182, 212, 0.18)',
    renderPage: (reduced) => (
      <div className="h-full flex flex-col justify-between gap-2 rounded-xl bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.16),transparent_60%)] p-2.5 border border-white/[0.05]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-white">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            Aether Copilot
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        </div>

        <div className="rounded-lg border border-cyan-400/25 bg-black/60 px-2.5 py-2 flex items-center justify-between">
          <span className="text-[9px] text-zinc-300 truncate">
            Generate Q4 growth forecast...
          </span>
          <motion.span
            animate={reduced ? undefined : { opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="w-1 h-3 bg-cyan-400 rounded-full shrink-0 ml-1"
          />
        </div>

        <div className="flex flex-wrap gap-1">
          {['Summarize', 'Deploy', 'Audit'].map((pill, i) => (
            <motion.span
              key={pill}
              animate={reduced ? undefined : { y: [0, -2, 0] }}
              transition={{ duration: 2.2, delay: i * 0.25, repeat: Infinity }}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[8px] text-zinc-300"
            >
              {pill}
            </motion.span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'lumina-store',
    domain: 'lumina.store',
    eyebrow: 'Luxury E-Commerce',
    title: 'Interactive Product Showcase',
    description:
      'Minimalist storefront with floating hardware previews and tactile checkout.',
    spanClass: 'md:col-span-4',
    glowColor: 'rgba(244, 63, 94, 0.18)',
    renderPage: (reduced) => (
      <div className="h-full flex flex-col justify-between gap-2 rounded-xl bg-[radial-gradient(circle_at_top_right,rgba(244,63,94,0.16),transparent_60%)] p-2.5 border border-white/[0.05]">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-white">LUMINA · S1</span>
          <span className="text-[9px] font-mono text-rose-300">$299</span>
        </div>

        {/* Floating Hardware Product Visual */}
        <div className="flex-1 flex items-center justify-center">
          <motion.div
            animate={reduced ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-16 h-16 rounded-2xl border border-rose-400/30 bg-gradient-to-br from-rose-500/25 via-zinc-900 to-black flex items-center justify-center shadow-[0_8px_20px_rgba(244,63,94,0.2)]"
          >
            <ShoppingBag className="w-6 h-6 text-rose-300" />
          </motion.div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400 ring-1 ring-white/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
          </div>
          <span className="rounded-full bg-white text-black px-2 py-0.5 text-[8px] font-semibold">
            Buy Now
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'pulse-metrics',
    domain: 'pulsemetrics.io',
    eyebrow: 'SaaS Telemetry Website',
    title: 'Live Performance Dashboards',
    description:
      'Streaming uptime monitors, animated sparklines, and clean data hierarchy.',
    spanClass: 'md:col-span-4',
    glowColor: 'rgba(168, 85, 247, 0.18)',
    renderPage: (reduced) => (
      <div className="h-full flex flex-col justify-between gap-2 rounded-xl bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.16),transparent_60%)] p-2.5 border border-white/[0.05]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-white">
            <Activity className="w-3 h-3 text-purple-400" />
            99.98% Uptime
          </span>
          <span className="text-[8px] font-mono text-emerald-400">+14.2%</span>
        </div>

        {/* Animated SVG Wave */}
        <svg viewBox="0 0 180 48" className="w-full h-12 overflow-visible">
          <defs>
            <linearGradient id="pulseGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0 36 Q 24 14, 48 26 T 96 18 T 144 24 T 180 10"
            fill="none"
            stroke="url(#pulseGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={reduced ? undefined : { pathLength: 0.2, opacity: 0.5 }}
            animate={reduced ? undefined : { pathLength: [0.2, 1, 0.2], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>

        <div className="flex justify-between text-[8px] font-mono text-zinc-400">
          <span>P95: 18ms</span>
          <span>Req/s: 4.2k</span>
        </div>
      </div>
    ),
  },
];

function GalleryCard({ item, index }: { item: GalleryItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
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
      <div
        ref={cardRef}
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

        {/* Animated Website Page Preview */}
        <div className="relative z-10 h-[195px] sm:h-[215px]">
          <BrowserFrame domain={item.domain}>{item.renderPage(prefersReducedMotion)}</BrowserFrame>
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

          <a
            href="#contact"
            aria-label={`Inquire about ${item.title}`}
            className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 group-hover:text-white group-hover:border-white/30 transition-colors"
          >
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function MarqueeSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Interactive Website Design Showcase"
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
              Web Craft &amp; Motion Concepts
            </span>
            <h2 className="font-[var(--font-inter)] mt-4 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
              Websites built to feel alive.
            </h2>
          </div>

          <p className="font-[var(--font-inter)] text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
            Interactive web experiences combining modern UI architecture, fluid motion, and crisp responsiveness.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {galleryItems.map((item, index) => (
            <GalleryCard key={item.id} item={item} index={index} />
          ))}

          {/* Full-Width Panoramic Edge Cloud Platform Concept */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-12"
          >
            <div className="group relative grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-950/90 hover:border-white/20 p-5 sm:p-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_20px_50px_rgba(0,0,0,0.6)] transition-colors duration-300">
              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                <div>
                  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-widest text-sky-300/90">
                    Global Edge Platform Concept
                  </span>
                  <h3 className="font-[var(--font-inter)] mt-4 text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    Sub-25ms Worldwide Delivery
                  </h3>
                  <p className="font-[var(--font-inter)] mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Multi-region edge routing UI with live latency indicators, animated node pulses, and instant status feedback.
                  </p>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-300 hover:text-white transition-colors w-fit"
                >
                  <span>Build Something Similar</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <div className="lg:col-span-7 h-[200px] sm:h-[220px]">
                <BrowserFrame domain="orbit.cloud">
                  <div className="h-full flex flex-col justify-between gap-3 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.14),transparent_60%)]">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-white">
                        <Globe2 className="w-3.5 h-3.5 text-sky-400" />
                        Global Edge Network
                      </span>
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                        38 Regions Online
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 flex-1">
                      {[
                        { region: 'US-East', city: 'Ashburn', ms: '12ms' },
                        { region: 'EU-West', city: 'Frankfurt', ms: '18ms' },
                        { region: 'AP-South', city: 'Mumbai', ms: '21ms' },
                      ].map((node, idx) => (
                        <div
                          key={node.region}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 flex flex-col justify-between"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-mono text-zinc-400">{node.region}</span>
                            <motion.span
                              animate={
                                prefersReducedMotion ? undefined : { scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }
                              }
                              transition={{ duration: 2, delay: idx * 0.4, repeat: Infinity }}
                              className="w-2 h-2 rounded-full bg-sky-400"
                            />
                          </div>
                          <div>
                            <span className="text-[11px] font-semibold text-white block">{node.city}</span>
                            <span className="text-[10px] font-mono text-emerald-400">{node.ms}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </BrowserFrame>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

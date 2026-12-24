'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  description: string;
  spanClass: string;
  aspectClass: string;
  glowColor: string;
  href: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 'interview-platform',
    src: '/marquee/showcase-1.jpg',
    alt: '3D smoked-glass display with electric blue waveform ribbons',
    eyebrow: 'Production Platform • 1L+ Visitors',
    title: 'AI Interview Intelligence',
    description:
      'Edge-cached Next.js & Spring Boot architecture accelerated with a frontend Bloom filter.',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10] sm:aspect-[16/9]',
    glowColor: 'rgba(59, 130, 246, 0.18)',
    href: '#projects',
  },
  {
    id: 'fleet-telemetry',
    src: '/marquee/showcase-2.jpg',
    alt: '3D dark topographic terrain with emerald laser route vectors',
    eyebrow: 'Real-Time Telematics',
    title: 'ELD & Route Compliance',
    description:
      '49 CFR Part 395 trip planning with WebSocket sync and Redis TTL caching.',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[16/10] md:aspect-auto md:h-full md:min-h-[280px]',
    glowColor: 'rgba(16, 185, 129, 0.18)',
    href: '#projects',
  },
  {
    id: 'neural-vector',
    src: '/marquee/showcase-3.jpg',
    alt: 'Translucent cyan and sapphire neural glass core with orbiting rings',
    eyebrow: 'Semantic NLP',
    title: 'Vector Search & Scoring',
    description:
      'Weighted ATS resume evaluation and compound skill-gap detection.',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[16/10]',
    glowColor: 'rgba(6, 182, 212, 0.18)',
    href: '#projects',
  },
  {
    id: 'media-ai',
    src: '/marquee/showcase-4.jpg',
    alt: 'Floating smoked-glass UI panels with crimson-rose neon edge lighting',
    eyebrow: 'ML Recommender',
    title: 'Adaptive Discovery Engine',
    description:
      'TF-IDF + Cosine Similarity filtering paired with conversational AI.',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[16/10]',
    glowColor: 'rgba(244, 63, 94, 0.18)',
    href: '#projects',
  },
  {
    id: 'rag-pipelines',
    src: '/marquee/showcase-5.jpg',
    alt: 'Isometric obsidian and amethyst-violet glass cube cluster with light beams',
    eyebrow: 'Generative AI',
    title: 'Offline RAG & Embeddings',
    description:
      'Local Flan-T5 + FAISS vector retrieval with privacy-first patient memory.',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[16/10]',
    glowColor: 'rgba(168, 85, 247, 0.18)',
    href: '#projects',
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
    const rx = ((y - rect.height / 2) / (rect.height / 2)) * -3.5;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 3.5;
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
        className={`group relative block w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-950/90 hover:border-white/20 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_20px_50px_rgba(0,0,0,0.6)] ${item.aspectClass}`}
      >
        {/* 3D Rendered Visual */}
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 42vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Cursor-Following Specular Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.hovered ? 1 : 0,
            background: `radial-gradient(360px circle at ${tilt.mx}% ${tilt.my}%, ${item.glowColor}, transparent 70%)`,
          }}
        />

        {/* Legibility Gradient Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/45 to-transparent"
        />

        {/* Card Content */}
        <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-black/45 backdrop-blur-md px-3 py-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-widest text-zinc-300">
              {item.eyebrow}
            </span>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/10 bg-black/45 backdrop-blur-md text-zinc-300 group-hover:text-white group-hover:border-white/30 transition-colors">
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <div className="mt-auto pt-8">
            <h3 className="font-[var(--font-inter)] text-lg sm:text-xl font-semibold tracking-tight text-white">
              {item.title}
            </h3>
            <p className="font-[var(--font-inter)] mt-1 text-xs sm:text-sm text-zinc-300/90 leading-relaxed max-w-md">
              {item.description}
            </p>
          </div>
        </div>
      </a>
    </motion.div>
  );
}

export default function MarqueeSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Visual Architecture & Systems Gallery"
      className="relative bg-[#0C0C0C] py-20 sm:py-28 px-4 sm:px-6 md:px-10 overflow-hidden"
    >
      {/* Subtle Ambient Section Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[280px] rounded-full bg-gradient-to-r from-blue-600/10 via-indigo-500/10 to-purple-600/10 blur-[120px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14"
        >
          <div>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-400">
              Systems &amp; Visual Craft
            </span>
            <h2 className="font-[var(--font-inter)] mt-4 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
              Engineered for clarity &amp; scale.
            </h2>
          </div>

          <p className="font-[var(--font-inter)] text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
            Production AI pipelines, real-time telemetry, and cloud-native interfaces designed with precision.
          </p>
        </motion.div>

        {/* Cohesive Bento Visual Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {galleryItems.map((item, index) => (
            <GalleryCard key={item.id} item={item} index={index} />
          ))}

          {/* Full-Width Panoramic Cloud & DevOps Feature Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-12"
          >
            <a
              href="#skills"
              className="group relative grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-950/90 hover:border-white/20 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_20px_50px_rgba(0,0,0,0.6)] transition-colors duration-300"
            >
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-widest text-amber-300/90">
                    Cloud &amp; DevOps Infrastructure
                  </span>
                  <h3 className="font-[var(--font-inter)] mt-4 text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    Zero-Downtime Production Delivery
                  </h3>
                  <p className="font-[var(--font-inter)] mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Containerized microservices, automated GitHub Actions CI/CD, Cloudflare edge routing, and observability built for live global traffic.
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-300 group-hover:text-white transition-colors">
                  <span>Explore Technical Stack</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              <div className="lg:col-span-7 relative aspect-[16/9] lg:aspect-auto lg:min-h-[240px] overflow-hidden">
                <Image
                  src="/marquee/showcase-6.jpg"
                  alt="3D studio render of distributed cloud compute nodes and orbital light rings"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/30 to-transparent hidden lg:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent lg:hidden"
                />
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

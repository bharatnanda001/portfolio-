'use client';

import React, { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  layer: 0 | 1 | 2;
  dur: number;
  delay: number;
  dimCenter: boolean;
  isSparkle: boolean;
}

// Realistic stellar spectral colors (blue-white, pure white, warm yellow-white, soft violet)
const STAR_COLORS = ['#ffffff', '#e0f2fe', '#bae6fd', '#fef3c7', '#ddd6fe'];

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export default function GalaxyBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const yLayer0 = useTransform(scrollYProgress, [0, 1], [-12, 12]);
  const yLayer1 = useTransform(scrollYProgress, [0, 1], [-24, 24]);
  const yLayer2 = useTransform(scrollYProgress, [0, 1], [-38, 38]);

  const stars = useMemo<Star[]>(() => {
    const list: Star[] = [];
    for (let i = 0; i < 130; i++) {
      const x = Number((seededRandom(i * 3 + 1) * 96 + 2).toFixed(2));
      const y = Number((seededRandom(i * 3 + 2) * 94 + 3).toFixed(2));
      const inCenter = x > 30 && x < 70 && y > 28 && y < 72;

      // Keep center text zone sparser for maximum legibility
      if (inCenter && seededRandom(i * 7 + 5) < 0.65) {
        continue;
      }

      const layer = (i % 3) as 0 | 1 | 2;
      const isSparkle = !inCenter && i % 9 === 0;
      const size = isSparkle
        ? Number((7 + seededRandom(i * 5 + 3) * 5).toFixed(2))
        : Number((1.1 + seededRandom(i * 5 + 3) * 1.9).toFixed(2));
      const dur = Number((2.8 + seededRandom(i * 11 + 4) * 4.2).toFixed(2));
      const delay = Number((seededRandom(i * 13 + 9) * 4.5).toFixed(2));
      const color = STAR_COLORS[i % STAR_COLORS.length];

      list.push({
        id: i,
        x,
        y,
        size,
        color,
        layer,
        dur,
        delay,
        dimCenter: inCenter,
        isSparkle,
      });
    }
    return list;
  }, []);

  const layerTransforms = [yLayer0, yLayer1, yLayer2];

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
    >
      {/* 1. Subtle Corner Nebula Clouds + Faint Milky Way Dust Band */}
      <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-indigo-600/10 blur-[120px]" />
      <div className="absolute -bottom-24 -right-24 w-[460px] h-[460px] rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="absolute top-1/4 -right-20 w-[340px] h-[340px] rounded-full bg-cyan-500/8 blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-12 w-[120%] h-44 bg-gradient-to-r from-transparent via-indigo-500/[0.04] to-transparent blur-[90px]" />

      {/* 2. Three Depth Layers of Realistic Twinkling & Drifting Stars */}
      {([0, 1, 2] as const).map((layerIdx) => (
        <motion.div
          key={layerIdx}
          style={{ y: layerTransforms[layerIdx] }}
          className={`absolute inset-0 will-change-transform galaxy-drift-${layerIdx}`}
        >
          {stars
            .filter((s) => s.layer === layerIdx)
            .map((star) =>
              star.isSparkle ? (
                <svg
                  key={star.id}
                  viewBox="0 0 24 24"
                  fill="none"
                  className="galaxy-twinkle absolute"
                  style={
                    {
                      left: `${star.x}%`,
                      top: `${star.y}%`,
                      width: `${star.size}px`,
                      height: `${star.size}px`,
                      filter: `drop-shadow(0 0 5px ${star.color})`,
                      '--twinkle-dur': `${star.dur}s`,
                      '--twinkle-delay': `${star.delay}s`,
                    } as React.CSSProperties
                  }
                >
                  <path
                    d="M12 0L13.6 10.4L24 12L13.6 13.6L12 24L10.4 13.6L0 12L10.4 10.4L12 0Z"
                    fill={star.color}
                  />
                </svg>
              ) : (
                <span
                  key={star.id}
                  className="galaxy-twinkle absolute rounded-full"
                  style={
                    {
                      left: `${star.x}%`,
                      top: `${star.y}%`,
                      width: `${star.size}px`,
                      height: `${star.size}px`,
                      backgroundColor: star.color,
                      boxShadow: `0 0 ${star.dimCenter ? 3 : 7}px ${star.color}`,
                      '--twinkle-dur': `${star.dur}s`,
                      '--twinkle-delay': `${star.delay}s`,
                    } as React.CSSProperties
                  }
                />
              )
            )}
        </motion.div>
      ))}

      {/* Rare Shooting Stars */}
      <div
        className="galaxy-shoot absolute top-[14%] right-[12%] w-24 h-[1.5px] rounded-full bg-gradient-to-r from-white via-sky-200 to-transparent opacity-0"
        style={{ '--shoot-dur': '9.5s', '--shoot-delay': '1.5s' } as React.CSSProperties}
      />
      <div
        className="galaxy-shoot absolute top-[32%] right-[28%] w-20 h-[1.5px] rounded-full bg-gradient-to-r from-purple-200 via-indigo-300 to-transparent opacity-0"
        style={{ '--shoot-dur': '12s', '--shoot-delay': '6s' } as React.CSSProperties}
      />

      {/* 3. Small Stylized Planets Toward Outer Edges */}
      <div
        className="galaxy-planet absolute top-[18%] right-[9%] sm:right-[12%]"
        style={{ '--planet-dur': '7.5s', '--planet-delay': '0s' } as React.CSSProperties}
      >
        <svg width="36" height="28" viewBox="0 0 36 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="saturnBody" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#c4b5fd" />
              <stop offset="55%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </radialGradient>
            <linearGradient id="saturnRing" x1="2" y1="18" x2="34" y2="10" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <circle cx="18" cy="14" r="8" fill="url(#saturnBody)" />
          <ellipse
            cx="18"
            cy="14"
            rx="16"
            ry="4.5"
            transform="rotate(-18 18 14)"
            stroke="url(#saturnRing)"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div
        className="galaxy-planet absolute bottom-[22%] left-[8%] sm:left-[12%]"
        style={{ '--planet-dur': '9s', '--planet-delay': '1.2s' } as React.CSSProperties}
      >
        <div
          className="w-5 h-5 sm:w-6 sm:h-6 rounded-full shadow-[0_0_16px_rgba(129,140,248,0.45)]"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, #e0e7ff 0%, #818cf8 45%, #312e81 100%)',
          }}
        />
      </div>

      <div
        className="galaxy-planet absolute top-[36%] left-[5%] sm:left-[8%]"
        style={{ '--planet-dur': '6.5s', '--planet-delay': '2.4s' } as React.CSSProperties}
      >
        <div
          className="w-2.5 h-2.5 rounded-full opacity-75"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #bae6fd 0%, #475569 100%)',
          }}
        />
      </div>

      <div
        className="galaxy-planet absolute bottom-[16%] right-[10%] sm:right-[14%]"
        style={{ '--planet-dur': '10s', '--planet-delay': '0.8s' } as React.CSSProperties}
      >
        <div
          className="w-2 h-2 rounded-full opacity-70 shadow-[0_0_8px_rgba(192,132,252,0.45)]"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #f5d0fe 0%, #6b21a8 100%)',
          }}
        />
      </div>
    </div>
  );
}

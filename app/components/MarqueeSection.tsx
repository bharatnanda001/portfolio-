'use client';

import React, { useEffect, useRef, useState } from 'react';

const row1Base = [
  { src: '/marquee/showcase-1.jpg', alt: 'AI Interview Platform UI Showcase' },
  { src: '/marquee/showcase-2.jpg', alt: 'Fleet Telematics & Route Intelligence UI' },
  { src: '/marquee/showcase-3.jpg', alt: 'AI Semantic Vector Search Neural Network' },
  { src: '/marquee/showcase-4.jpg', alt: 'AI Cinema Streaming Recommender UI' },
  { src: '/marquee/showcase-5.jpg', alt: 'RAG & LLM Pipeline Architecture' },
  { src: '/marquee/showcase-6.jpg', alt: 'Cloud DevOps & CI/CD Systems' },
];

const row2Base = [
  { src: '/marquee/showcase-6.jpg', alt: 'Cloud DevOps & CI/CD Systems' },
  { src: '/marquee/showcase-5.jpg', alt: 'RAG & LLM Pipeline Architecture' },
  { src: '/marquee/showcase-4.jpg', alt: 'AI Cinema Streaming Recommender UI' },
  { src: '/marquee/showcase-3.jpg', alt: 'AI Semantic Vector Search Neural Network' },
  { src: '/marquee/showcase-2.jpg', alt: 'Fleet Telematics & Route Intelligence UI' },
  { src: '/marquee/showcase-1.jpg', alt: 'AI Interview Platform UI Showcase' },
];

const row1 = [...row1Base, ...row1Base, ...row1Base];
const row2 = [...row2Base, ...row2Base, ...row2Base];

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
          {row1.map((item, i) => (
            <img
              key={`r1-${i}`}
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="w-[260px] h-[170px] sm:w-[340px] sm:h-[220px] md:w-[420px] md:h-[270px] shrink-0 rounded-2xl object-cover border border-white/10"
            />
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
          {row2.map((item, i) => (
            <img
              key={`r2-${i}`}
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="w-[260px] h-[170px] sm:w-[340px] sm:h-[220px] md:w-[420px] md:h-[270px] shrink-0 rounded-2xl object-cover border border-white/10"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

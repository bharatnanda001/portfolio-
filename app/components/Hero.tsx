'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import FadeIn from './FadeIn';
import Magnet from './Magnet';
import { ContactButton, LiveProjectButton } from './Buttons';
import GalaxyBackground from './GalaxyBackground';

const RESUME_URL =
  'https://drive.google.com/drive/folders/11SBFpfS5OMElKp8RXitH2MGMO3mWVqoS';

export default function HeroSection() {
  const avatarRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, scale: 1 });

  const handleAvatarMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!avatarRef.current) return;
    const rect = avatarRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotateX = (y / (rect.height / 2)) * -12;
    const rotateY = (x / (rect.width / 2)) * 12;

    setTilt({ rotateX, rotateY, scale: 1.04 });
  };

  const handleAvatarMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, scale: 1 });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[82dvh] sm:min-h-[100dvh] flex flex-col justify-between bg-[#0C0C0C] pt-16 sm:pt-24"
      style={{ overflowX: 'clip' }}
    >
      {/* Twinkling Starfield & Galaxy Background (z-0) */}
      <GalaxyBackground />

      {/* Availability Pill */}
      <div className="relative z-30 flex justify-center px-4 sm:px-6 md:px-10 pt-2 sm:pt-4 mb-2 sm:mb-4">
        <FadeIn delay={0.05} y={12}>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/90 font-medium text-center">
              Available for new opportunities
            </span>
          </div>
        </FadeIn>
      </div>

      {/* Centered Split Headline */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 md:px-10 py-2 sm:py-6 w-full">
        <h1 className="font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap w-full flex items-center justify-center gap-2 sm:gap-0 sm:grid sm:grid-cols-2 text-[11vw] sm:text-[7.5vw] md:text-[7.8vw] lg:text-[8vw] select-none">
          <span className="hero-heading inline-block sm:pr-24 md:pr-32 lg:pr-40 sm:text-right">
            Hi, i’m
          </span>
          <span className="hero-heading inline-block sm:pl-24 md:pl-32 lg:pl-40 sm:text-left">
            bharat
          </span>
        </h1>
      </div>

      {/* Transparent Cutout Avatar + Ambient Glow */}
      <div className="relative mx-auto mt-0.5 mb-2 sm:my-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2 z-20 lg:bottom-8 w-[175px] sm:w-[290px] md:w-[340px] lg:w-[440px]">
        <FadeIn delay={0.35} y={24}>
          <Magnet
            padding={140}
            strength={3.5}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <div
              ref={avatarRef}
              onMouseMove={handleAvatarMouseMove}
              onMouseLeave={handleAvatarMouseLeave}
              className="avatar-container relative w-full flex items-end justify-center"
            >
              <div className="absolute inset-4 -z-10 rounded-full bg-gradient-to-tr from-blue-600/20 via-indigo-500/15 to-red-600/15 blur-[100px]" />

              <Image
                src="/avatar-cutout.png"
                alt="Bharat Nanda — Software Engineer & AI Developer"
                width={720}
                height={720}
                priority
                sizes="(max-width: 640px) 200px, (max-width: 768px) 290px, (max-width: 1024px) 340px, 440px"
                className="avatar-image w-full h-auto object-contain"
                style={{
                  transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${tilt.scale})`,
                  maskImage:
                    'linear-gradient(to bottom, black 75%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 75%, transparent 100%)',
                }}
              />
            </div>
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-30 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-5 sm:gap-6 pb-8 sm:pb-10 px-4 sm:px-6 md:px-10 max-w-7xl w-full mx-auto">
        <FadeIn delay={0.25} y={18}>
          <div className="relative pl-4 sm:pl-5 max-w-full sm:max-w-[480px] md:max-w-[540px] font-[var(--font-inter)]">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0.5 bottom-0.5 w-[2.5px] rounded-full bg-gradient-to-b from-blue-400 via-indigo-400 to-red-500/70"
            />

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-full w-full bg-green-500" />
                </span>
                <p className="text-white font-bold text-base sm:text-xl md:text-2xl leading-snug tracking-tight">
                  Software Engineering, AI &amp;{' '}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-red-400">
                    Full Stack
                  </span>{' '}
                  Developer
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0 text-zinc-400"
                >
                  <circle
                    cx="8"
                    cy="3"
                    r="1.5"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  <circle
                    cx="3"
                    cy="12"
                    r="1.5"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  <circle
                    cx="13"
                    cy="12"
                    r="1.5"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  <path
                    d="M7.2 4.3L3.8 10.7M8.8 4.3L12.2 10.7M4.5 12H11.5"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="text-zinc-400 font-medium text-sm sm:text-base md:text-lg leading-relaxed tracking-wide">
                  Building scalable, intelligent systems &amp; real-world products.
                </p>
              </div>

              {/* Quick Profile Links */}
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs uppercase tracking-widest text-zinc-400">
                <a
                  href="https://github.com/bharatnanda001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/bharat-nanda-01648028a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-blue-300 hover:text-blue-200 transition-colors"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.4} y={18} className="w-full lg:w-auto">
          <div className="flex flex-col xs:flex-row sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full lg:w-auto">
            <LiveProjectButton
              href="#projects"
              className="flex-1 lg:flex-initial justify-center min-h-[44px] px-5! py-2.5! sm:px-7! sm:py-3!"
            >
              View Projects ↓
            </LiveProjectButton>
            <ContactButton
              href="#contact"
              className="flex-1 lg:flex-initial justify-center min-h-[44px] px-6! py-2.5! sm:px-9! sm:py-3.5!"
            >
              Contact Me
            </ContactButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

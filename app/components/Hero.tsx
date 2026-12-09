'use client';

import React, { useRef, useState } from 'react';
import FadeIn from './FadeIn';
import Magnet from './Magnet';
import { ContactButton, LiveProjectButton } from './Buttons';
import GalaxyBackground from './GalaxyBackground';

const RESUME_URL = 'https://drive.google.com/drive/folders/11SBFpfS5OMElKp8RXitH2MGMO3mWVqoS';

const navLinks = [
  { label: 'About', href: '#about', external: false },
  { label: 'Skills', href: '#skills', external: false },
  { label: 'Projects', href: '#projects', external: false },
  { label: 'Contact', href: '#contact', external: false },
  { label: 'Resume ↗', href: RESUME_URL, external: true },
];

export default function HeroSection() {
  const avatarRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, scale: 1 });
  const [activeNav, setActiveNav] = useState<string | null>(null);

  const handleAvatarMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!avatarRef.current) return;
    const rect = avatarRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotateX = (y / (rect.height / 2)) * -12;
    const rotateY = (x / (rect.width / 2)) * 12;

    setTilt({ rotateX, rotateY, scale: 1.05 });
  };

  const handleAvatarMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, scale: 1 });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen sm:h-screen flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Twinkling Starfield & Galaxy Background (z-0) */}
      <GalaxyBackground />

      {/* Top Navbar */}
      <FadeIn delay={0} y={-20} as="nav" className="relative z-40 w-full px-4 sm:px-6 md:px-10 pt-4 sm:pt-6 md:pt-8">
        <div className="flex flex-wrap items-center justify-center sm:justify-between gap-x-4 gap-y-1.5 sm:gap-2 w-full">
          {navLinks.map((link) => {
            const isActive = activeNav === link.label;
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                onClick={() => setActiveNav(link.label)}
                className={`group relative py-1 font-[var(--font-cursive)] italic font-semibold tracking-wide text-[17px] sm:text-2xl md:text-3xl lg:text-[2rem] transition-all duration-300 hover:scale-105 active:scale-95 whitespace-nowrap ${
                  isActive
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-red-400 drop-shadow-[0_0_16px_rgba(96,165,250,0.85)]'
                    : 'text-[#D7E2EA] hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-blue-400 hover:via-indigo-300 hover:to-red-400 hover:drop-shadow-[0_0_14px_rgba(96,165,250,0.8)] active:drop-shadow-[0_0_18px_rgba(248,113,113,0.95)]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-1 left-0 h-[2px] rounded-full bg-gradient-to-r from-blue-400 to-red-400 shadow-[0_0_10px_rgba(96,165,250,0.8)] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            );
          })}
        </div>
      </FadeIn>

      {/* Availability Pill (cleanly below navbar, above avatar head) */}
      <div className="relative z-30 flex justify-center px-4 sm:px-6 md:px-10 pt-5 sm:pt-6 mb-2 sm:mb-6">
        <FadeIn delay={0.08} y={12}>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/90 font-medium">
              AVAILABLE FOR NEW OPPORTUNITIES
            </span>
          </div>
        </FadeIn>
      </div>

      {/* Centered Split Headline (centered above avatar on mobile, split around avatar on sm+) */}
      <div className="relative z-10 flex-1 flex flex-col sm:flex-row items-center justify-center px-4 md:px-10 py-3 sm:py-0 w-full">
        <h1 className="font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap w-full flex items-center justify-center gap-2 sm:gap-0 sm:grid sm:grid-cols-2 text-[10vw] sm:text-[7.8vw] md:text-[8vw] lg:text-[8.2vw] select-none">
          <span className="hero-heading inline-block sm:pr-24 md:pr-32 lg:pr-36 sm:text-right">
            Hi, i’m
          </span>
          <span className="hero-heading inline-block sm:pl-24 md:pl-32 lg:pl-36 sm:text-left">
            bharat
          </span>
        </h1>
      </div>

      {/* Layer 2 (z-20): Transparent Cutout Avatar + Ambient Glow */}
      <div className="relative mx-auto mt-1 mb-3 sm:my-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2 z-20 sm:bottom-8 md:bottom-10 w-[210px] sm:w-[335px] md:w-[400px] lg:w-[470px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <div
              ref={avatarRef}
              onMouseMove={handleAvatarMouseMove}
              onMouseLeave={handleAvatarMouseLeave}
              className="avatar-container relative w-full flex items-end justify-center"
            >
              {/* Soft ambient glow strictly on background div */}
              <div className="absolute inset-4 -z-10 rounded-full bg-gradient-to-tr from-blue-600/25 via-indigo-500/15 to-red-600/20 blur-[110px]" />

              <img
                src="/avatar-cutout.png"
                alt="Bharat Nanda — Developer Bitmoji Avatar"
                loading="eager"
                className="avatar-image w-full h-auto object-contain"
                style={{
                  transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${tilt.scale})`,
                  maskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
                }}
              />
            </div>
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-30 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-5 sm:gap-6 pb-8 sm:pb-12 px-4 sm:px-6 md:px-10">
        <FadeIn delay={0.35} y={20}>
          <div className="relative pl-4 sm:pl-5 max-w-full sm:max-w-[480px] md:max-w-[560px] font-[var(--font-inter)]">
            {/* Far-left 2px glowing vertical gradient accent line */}
            <span
              aria-hidden="true"
              className="absolute left-0 top-0.5 bottom-0.5 w-[2.5px] rounded-full bg-gradient-to-b from-blue-400 via-indigo-400 to-red-500/70 shadow-[0_0_12px_rgba(59,130,246,0.55)]"
            />

            <div className="flex flex-col gap-2.5">
              {/* Main Title with pulsing green active dot */}
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.6)]" />
                </span>
                <p className="text-white font-bold text-base sm:text-xl md:text-2xl leading-snug tracking-tight">
                  Software Engineering, AI &amp;{' '}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-red-400">
                    Full Stack
                  </span>{' '}
                  Developer
                </p>
              </div>

              {/* Sub-text with tiny custom AI node vector icon */}
              <div className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0 text-zinc-400"
                >
                  <circle cx="8" cy="3" r="1.5" stroke="currentColor" strokeWidth="1.25" />
                  <circle cx="3" cy="12" r="1.5" stroke="currentColor" strokeWidth="1.25" />
                  <circle cx="13" cy="12" r="1.5" stroke="currentColor" strokeWidth="1.25" />
                  <path
                    d="M7.2 4.3L3.8 10.7M8.8 4.3L12.2 10.7M4.5 12H11.5"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="text-zinc-400 font-medium text-sm sm:text-base md:text-lg leading-relaxed tracking-wide">
                  Building scalable, intelligent systems.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.5} y={20} className="w-full sm:w-auto">
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <LiveProjectButton href="#projects" className="flex-1 sm:flex-initial justify-center px-5! py-2.5! sm:px-8! sm:py-3!">
              View Projects ↓
            </LiveProjectButton>
            <ContactButton href="#contact" className="flex-1 sm:flex-initial justify-center px-6! py-2.5! sm:px-10! sm:py-3.5! md:px-12! md:py-4!">
              Contact Me
            </ContactButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

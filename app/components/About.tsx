'use client';

import React from 'react';
import FadeIn from './FadeIn';
import AnimatedText from './AnimatedText';
import { ContactButton } from './Buttons';
import GalaxyBackground from './GalaxyBackground';

const aboutParagraph =
  'I’m Bharat Nanda, a final-year Computer Science student with a strong interest in software engineering, backend development, artificial intelligence, and building scalable digital products. I have hands-on experience building REST APIs, ERP systems, and AI-powered web applications using Java, Python, FastAPI, React.js, Node.js, and SQL databases — combining clean architectures with graphic design and UI aesthetics to create real-world impact.';

function AmbientFlightLayer() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none z-10 motion-reduce:hidden"
    >
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="exhaustCyan" x1="-55" y1="0" x2="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="65%" stopColor="#818cf8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="exhaustPurple" x1="-48" y1="0" x2="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0" />
            <stop offset="65%" stopColor="#c084fc" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#f1f5f9" stopOpacity="0.75" />
          </linearGradient>
          <filter id="planeGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="rgba(129, 140, 248, 0.75)" />
          </filter>
        </defs>

        {/* Flight Path 1: Bottom-left to top-right */}
        <path
          id="flight-path-1"
          d="M -80 700 C 280 580, 720 220, 1280 90"
          stroke="rgba(56, 189, 248, 0.18)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />

        {/* Flight Path 2: Right-middle curving up to top-left */}
        <path
          id="flight-path-2"
          d="M 1280 480 C 860 520, 420 180, -80 120"
          stroke="rgba(168, 85, 247, 0.18)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />

        {/* Flight Path 3: Wider subtle arc near bottom */}
        <path
          id="flight-path-3"
          d="M -60 560 C 360 740, 840 680, 1280 420"
          stroke="rgba(56, 189, 248, 0.14)"
          strokeWidth="1.25"
          strokeDasharray="6 8"
        />

        {/* Plane 1: Sleek Airliner (opacity 0.85, 14s) */}
        <g opacity="0.85" filter="url(#planeGlow)">
          <path d="M -64 -2.2 L -12 -0.8 L -12 0.8 L -64 2.2 Z" fill="url(#exhaustCyan)" />
          {/* Fuselage */}
          <path d="M 16 0 C 16 1.8 11 2.5 4 2.5 L -12 2 L -16 0 L -12 -2 L 4 -2.5 C 11 -2.5 16 -1.8 16 0 Z" fill="#F8FAFC" />
          {/* Swept Main Wings */}
          <path d="M 4 -1.5 L -6 -15 L -9 -15 L -2 -1.5 Z" fill="#E2E8F0" />
          <path d="M 4 1.5 L -6 15 L -9 15 L -2 1.5 Z" fill="#E2E8F0" />
          {/* Tail Stabilizers */}
          <path d="M -9 -1 L -14 -6.5 L -16 -6.5 L -12.5 -1 Z" fill="#CBD5E1" />
          <path d="M -9 1 L -14 6.5 L -16 6.5 L -12.5 1 Z" fill="#CBD5E1" />
          <animateMotion dur="14s" repeatCount="indefinite" rotate="auto" begin="0s">
            <mpath href="#flight-path-1" />
          </animateMotion>
        </g>

        {/* Plane 2: Medium Airliner (opacity 0.7, 19s) */}
        <g opacity="0.7" filter="url(#planeGlow)" transform="scale(0.82)">
          <path d="M -58 -2 L -11 -0.7 L -11 0.7 L -58 2 Z" fill="url(#exhaustPurple)" />
          <path d="M 14 0 C 14 1.6 9.5 2.2 3.5 2.2 L -10.5 1.8 L -14 0 L -10.5 -1.8 L 3.5 -2.2 C 9.5 -2.2 14 -1.6 14 0 Z" fill="#F1F5F9" />
          <path d="M 3.5 -1.3 L -5 -13 L -7.8 -13 L -1.8 -1.3 Z" fill="#E2E8F0" />
          <path d="M 3.5 1.3 L -5 13 L -7.8 13 L -1.8 1.3 Z" fill="#E2E8F0" />
          <path d="M -8 -0.9 L -12.5 -5.5 L -14.5 -5.5 L -11 -0.9 Z" fill="#CBD5E1" />
          <path d="M -8 0.9 L -12.5 5.5 L -14.5 5.5 L -11 0.9 Z" fill="#CBD5E1" />
          <animateMotion dur="19s" repeatCount="indefinite" rotate="auto" begin="-6s">
            <mpath href="#flight-path-2" />
          </animateMotion>
        </g>

        {/* Plane 3: Distant Airliner (opacity 0.55, 24s) */}
        <g opacity="0.55" filter="url(#planeGlow)" transform="scale(0.68)">
          <path d="M -52 -1.6 L -10 -0.6 L -10 0.6 L -52 1.6 Z" fill="url(#exhaustCyan)" />
          <path d="M 12 0 C 12 1.4 8 2 3 2 L -9 1.5 L -12 0 L -9 -1.5 L 3 -2 C 8 -2 12 -1.4 12 0 Z" fill="#E2E8F0" />
          <path d="M 3 -1.2 L -4.5 -11 L -7 -11 L -1.5 -1.2 Z" fill="#CBD5E1" />
          <path d="M 3 1.2 L -4.5 11 L -7 11 L -1.5 1.2 Z" fill="#CBD5E1" />
          <path d="M -7 -0.8 L -11 -4.8 L -12.8 -4.8 L -9.5 -0.8 Z" fill="#94A3B8" />
          <path d="M -7 0.8 L -11 4.8 L -12.8 4.8 L -9.5 0.8 Z" fill="#94A3B8" />
          <animateMotion dur="24s" repeatCount="indefinite" rotate="auto" begin="-11s">
            <mpath href="#flight-path-3" />
          </animateMotion>
        </g>
      </svg>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen px-5 sm:px-8 md:px-10 py-20 flex flex-col items-center justify-center bg-[#0C0C0C] overflow-hidden"
    >
      {/* Deep Space Galaxy Background (z-0) */}
      <GalaxyBackground />

      {/* Ambient Flying Airplanes Layer (z-10, behind z-30 text) */}
      <AmbientFlightLayer />

      {/* Top-left 3D asset */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[78px] sm:w-[160px] md:w-[210px] opacity-55 sm:opacity-100 z-10"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt="Decorative 3D moon"
          className="w-full h-auto object-contain"
        />
      </FadeIn>

      {/* Bottom-left 3D asset */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute bottom-[6%] sm:bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[72px] sm:w-[140px] md:w-[180px] opacity-55 sm:opacity-100 z-10"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt="Decorative 3D shape"
          className="w-full h-auto object-contain"
        />
      </FadeIn>

      {/* Top-right 3D asset */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[78px] sm:w-[160px] md:w-[210px] opacity-55 sm:opacity-100 z-10"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt="Decorative 3D block"
          className="w-full h-auto object-contain"
        />
      </FadeIn>

      {/* Bottom-right 3D asset */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute bottom-[6%] sm:bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[82px] sm:w-[170px] md:w-[220px] opacity-55 sm:opacity-100 z-10"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt="Decorative 3D sphere"
          className="w-full h-auto object-contain"
        />
      </FadeIn>

      {/* Centered Content (z-30, with subtle dark radial shield so planes pass strictly behind text) */}
      <div className="relative z-30 flex flex-col items-center gap-16 sm:gap-20 md:gap-24 max-w-4xl mx-auto">
        <div className="relative flex flex-col items-center gap-10 sm:gap-14 md:gap-16 px-4 py-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-[#0C0C0C]/85 blur-2xl"
          />
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={aboutParagraph}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[720px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <FadeIn delay={0.2} y={20}>
          <ContactButton href="#contact">Contact Me</ContactButton>
        </FadeIn>
      </div>
    </section>
  );
}

'use client';

import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  MotionValue,
} from 'framer-motion';
import {
  Code2,
  Monitor,
  Server,
  Database,
  Bot,
  Cloud,
  Smartphone,
  Cpu,
  type LucideIcon,
} from 'lucide-react';
import FadeIn from './FadeIn';

interface SkillDomain {
  num: string;
  icon: LucideIcon;
  title: string;
  tag: string;
  skills: string[];
}

const skillDomains: SkillDomain[] = [
  {
    num: '01',
    icon: Code2,
    title: 'Languages',
    tag: 'Core',
    skills: ['Java', 'Python', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'Dart'],
  },
  {
    num: '02',
    icon: Monitor,
    title: 'Frontend Development',
    tag: 'Modern Web',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'TypeScript',
      'React.js',
      'Next.js',
      'Vite',
      'Tailwind CSS',
      'Bootstrap',
      'Responsive Web Design',
      'Material UI',
      'Redux Toolkit',
      'React Hooks',
      'Component-Based Architecture',
      'UI/UX Implementation',
    ],
  },
  {
    num: '03',
    icon: Server,
    title: 'Backend Development',
    tag: 'Scalable Systems',
    skills: [
      'Node.js',
      'Express.js',
      'Java Spring Boot',
      'FastAPI',
      'Django REST Framework',
      'REST API Development',
      'API Integration',
      'JWT Authentication',
      'Role-Based Access Control (RBAC)',
      'Middleware Development',
      'Server-Side Development',
      'Microservices Fundamentals',
    ],
  },
  {
    num: '04',
    icon: Database,
    title: 'Databases',
    tag: 'Data Layer',
    skills: [
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'SQLite',
      'Database Design',
      'Database Optimization',
      'SQL Queries',
      'Joins & Subqueries',
      'Database Indexing',
      'Transaction Management',
      'Knex.js',
      'Database Integration',
    ],
  },
  {
    num: '05',
    icon: Bot,
    title: 'AI & Machine Learning',
    tag: 'Specialization',
    skills: [
      'Machine Learning',
      'Deep Learning Fundamentals',
      'Natural Language Processing (NLP)',
      'Generative AI',
      'Large Language Models (LLMs)',
      'Retrieval-Augmented Generation (RAG)',
      'LangChain',
      'Hugging Face',
      'FAISS',
      'Vector Databases',
      'Prompt Engineering',
      'AI Chatbot Development',
      'Model Integration',
      'Text-to-Speech (TTS)',
      'Speech Processing',
      'Model Quantization',
    ],
  },
  {
    num: '06',
    icon: Cloud,
    title: 'DevOps & Cloud Technologies',
    tag: 'Infrastructure',
    skills: [
      'Git',
      'GitHub',
      'Docker',
      'Docker Compose',
      'GitHub Actions',
      'CI/CD Pipelines',
      'Cloudflare',
      'Vercel',
      'Linux Fundamentals',
      'Nginx',
      'Environment Configuration',
      'Production Deployment',
      'DNS Configuration',
      'Application Monitoring',
      'Log Management',
    ],
  },
  {
    num: '07',
    icon: Smartphone,
    title: 'Mobile App Development',
    tag: 'Cross-Platform',
    skills: [
      'Flutter',
      'Dart',
      'Android Development Fundamentals',
      'Java–Android Integration',
      'Mobile UI Development',
      'API Integration',
      'State Management',
      'Offline-First Architecture',
    ],
  },
  {
    num: '08',
    icon: Cpu,
    title: 'Software Engineering',
    tag: 'Foundations',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (OOP)',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'System Design Fundamentals',
      'Software Development Life Cycle (SDLC)',
      'Debugging & Troubleshooting',
      'Performance Optimization',
      'Clean Code',
      'Design Patterns',
      'Multithreading Fundamentals',
      'Distributed Systems Fundamentals',
    ],
  },
];

function CheckpointDot({
  progress,
  threshold,
}: {
  progress: MotionValue<number>;
  threshold: number;
}) {
  const [passed, setPassed] = useState(false);

  useMotionValueEvent(progress, 'change', (latest) => {
    setPassed(latest >= threshold - 0.02);
  });

  return (
    <div
      style={{ top: `${threshold * 94 + 3}%` }}
      className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full transition-all duration-300 ${
        passed
          ? 'bg-indigo-400 scale-110 shadow-[0_0_10px_rgba(99,102,241,0.95)] ring-2 ring-blue-300/60'
          : 'bg-zinc-600/70 scale-90'
      }`}
    />
  );
}

function SportsCarSvg({ scrollDir }: { scrollDir: 'down' | 'up' }) {
  const isDown = scrollDir === 'down';
  return (
    <svg
      width="38"
      height="72"
      viewBox="0 0 28 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_8px_16px_rgba(0,0,0,0.7)]"
    >
      {/* Headlight beams (ahead / bottom when facing down) */}
      <path
        d="M5 47L1 54H10L8 47H5Z"
        fill="url(#headlightBeam)"
        opacity={isDown ? 0.9 : 0.35}
      />
      <path
        d="M20 47L18 54H27L23 47H20Z"
        fill="url(#headlightBeam)"
        opacity={isDown ? 0.9 : 0.35}
      />

      {/* Taillight glow (behind / top) */}
      <rect
        x="4.5"
        y="3"
        width="5"
        height="2.5"
        rx="1"
        fill="#ef4444"
        opacity={isDown ? 0.55 : 1}
      />
      <rect
        x="18.5"
        y="3"
        width="5"
        height="2.5"
        rx="1"
        fill="#ef4444"
        opacity={isDown ? 0.55 : 1}
      />

      {/* Side mirrors */}
      <rect x="1.5" y="21" width="2.5" height="4" rx="1" fill="#e2e8f0" />
      <rect x="24" y="21" width="2.5" height="4" rx="1" fill="#e2e8f0" />

      {/* Main pearl-white / silver racing body */}
      <rect
        x="4"
        y="4"
        width="20"
        height="43"
        rx="7.5"
        fill="url(#carBody)"
        stroke="#cbd5e1"
        strokeWidth="1"
      />

      {/* Twin racing stripes */}
      <line x1="12" y1="5" x2="12" y2="46" stroke="#2563eb" strokeOpacity="0.55" strokeWidth="1.4" />
      <line x1="16" y1="5" x2="16" y2="46" stroke="#ef4444" strokeOpacity="0.55" strokeWidth="1.4" />

      {/* Rear window */}
      <path d="M7.5 11.5C7.5 10.2 8.6 9.5 10 9.5H18C19.4 9.5 20.5 10.2 20.5 11.5L19.5 16.5H8.5L7.5 11.5Z" fill="#0f172a" />

      {/* Roof */}
      <rect x="8.2" y="17" width="11.6" height="9.5" rx="2.5" fill="#f8fafc" stroke="#94a3b8" strokeOpacity="0.6" strokeWidth="0.7" />

      {/* Front windshield */}
      <path d="M8.5 27H19.5L20.8 34C20.8 35.2 19.6 36 18 36H10C8.4 36 7.2 35.2 7.2 34L8.5 27Z" fill="#0f172a" />

      {/* Hood racing vents */}
      <line x1="10.2" y1="38.5" x2="10.2" y2="43.5" stroke="#64748b" strokeOpacity="0.6" strokeWidth="1" strokeLinecap="round" />
      <line x1="17.8" y1="38.5" x2="17.8" y2="43.5" stroke="#64748b" strokeOpacity="0.6" strokeWidth="1" strokeLinecap="round" />

      {/* Headlights */}
      <rect
        x="5.2"
        y="44.2"
        width="4.5"
        height="2.2"
        rx="1"
        fill={isDown ? '#fef08a' : '#e2e8f0'}
      />
      <rect
        x="18.3"
        y="44.2"
        width="4.5"
        height="2.2"
        rx="1"
        fill={isDown ? '#fef08a' : '#e2e8f0'}
      />

      <defs>
        <linearGradient id="carBody" x1="14" y1="4" x2="14" y2="47" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#f1f5f9" />
          <stop offset="1" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="headlightBeam" x1="14" y1="47" x2="14" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fef08a" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fef08a" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function SkillsSection() {
  const skillsTrackRef = useRef<HTMLDivElement>(null);
  const [scrollDir, setScrollDir] = useState<'down' | 'up'>('down');
  const prevProgressRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: skillsTrackRef,
    offset: ['start center', 'end center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const carTop = useTransform(smoothProgress, [0, 1], ['0%', '96%']);
  const trailHeight = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReducedMotion) return;
    if (latest > prevProgressRef.current) {
      setScrollDir('down');
    } else if (latest < prevProgressRef.current) {
      setScrollDir('up');
    }
    prevProgressRef.current = latest;
  });

  return (
    <section
      id="skills"
      className="relative bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[32px] sm:rounded-t-[50px] md:rounded-t-[60px] px-4 sm:px-8 md:px-10 py-16 sm:py-24 md:py-32"
    >
      <div className="max-w-5xl mx-auto">
        <div className="relative mb-12 sm:mb-20 md:mb-28">
          {/* Decorative Coding Symbols */}
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex items-center justify-center absolute -top-2 left-[12%] md:left-[18%] px-3 py-1 rounded-xl border border-[#0C0C0C]/15 bg-[#0C0C0C]/[0.04] font-mono text-sm md:text-base font-bold text-blue-600 -rotate-12 select-none"
          >
            &lt;/&gt;
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex items-center justify-center absolute top-2 right-[12%] md:right-[18%] px-3 py-1 rounded-xl border border-[#0C0C0C]/15 bg-[#0C0C0C]/[0.04] font-mono text-sm md:text-base font-bold text-rose-600 rotate-12 select-none"
          >
            &#123; &#125;
          </span>
          <span
            aria-hidden="true"
            className="hidden md:inline-flex items-center justify-center absolute bottom-2 left-[8%] lg:left-[14%] px-2.5 py-1 rounded-lg border border-[#0C0C0C]/10 bg-[#0C0C0C]/[0.03] font-mono text-xs font-semibold text-[#0C0C0C]/60 rotate-6 select-none"
          >
            &gt;_
          </span>
          <span
            aria-hidden="true"
            className="hidden md:inline-flex items-center justify-center absolute bottom-2 right-[8%] lg:right-[14%] px-2.5 py-1 rounded-lg border border-[#0C0C0C]/10 bg-[#0C0C0C]/[0.03] font-mono text-xs font-semibold text-[#0C0C0C]/60 -rotate-6 select-none"
          >
            01
          </span>

          <FadeIn delay={0} y={40}>
            <h2
              className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight text-center flex items-center justify-center gap-3 sm:gap-5"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              <span className="font-mono text-[0.38em] text-blue-600 select-none">&lt;/&gt;</span>
              <span>Skills</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1} y={20}>
            <p className="font-[var(--font-cursive)] italic font-semibold text-lg sm:text-xl md:text-2xl tracking-wide text-[#0C0C0C]/75 text-center mt-4 max-w-2xl mx-auto transition-all duration-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-blue-600 hover:via-indigo-600 hover:to-red-600 hover:drop-shadow-[0_0_12px_rgba(37,99,235,0.35)] active:scale-[0.99] cursor-pointer">
              Core technologies, frameworks, and system foundations built through practical development.
            </p>
          </FadeIn>
        </div>

        <div ref={skillsTrackRef} className="relative md:pl-24 lg:pl-28">
          {/* Vertical Road Track (Desktop - Left Side) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-0 lg:left-2 top-0 bottom-0 w-12 lg:w-14 pointer-events-none"
          >
            <div className="relative w-full h-full bg-zinc-900 rounded-full border border-zinc-200 shadow-inner overflow-hidden">
              {/* Scroll-progress trail */}
              <motion.div
                style={{ height: trailHeight }}
                className="absolute top-0 inset-x-0 bg-gradient-to-b from-blue-600 via-indigo-500 to-rose-500 opacity-30"
              />

              {/* Dashed white center lane */}
              <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 border-l-2 border-dashed border-white/25" />

              {/* Skill row checkpoints */}
              {skillDomains.map((domain, idx) => (
                <CheckpointDot
                  key={domain.num}
                  progress={smoothProgress}
                  threshold={idx / (skillDomains.length - 1)}
                />
              ))}
            </div>

            {/* Top-down Moving Sports Car */}
            <motion.div
              style={{ top: carTop }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform z-10"
            >
              <SportsCarSvg scrollDir={scrollDir} />
            </motion.div>
          </div>

          <div className="flex flex-col">
            {skillDomains.map((domain, i) => {
              const Icon = domain.icon;
              return (
                <FadeIn key={domain.num} delay={i * 0.08} y={25}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-12 py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15 first:border-t first:border-[#0C0C0C]/15">
                    {/* Left: Massive Index Number */}
                    <div className="shrink-0">
                      <span
                        className="font-black leading-none text-[#0C0C0C] tracking-tighter block"
                        style={{ fontSize: 'clamp(3rem, 9vw, 120px)' }}
                      >
                        {domain.num}
                      </span>
                    </div>

                    {/* Right: Category Title + Badge + Interactive Skill Pills */}
                    <div className="flex-1 flex flex-col gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0C0C0C] text-white shrink-0"
                          aria-hidden="true"
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-tight text-[#0C0C0C]">
                          {domain.title}
                        </h3>
                        <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest bg-[#0C0C0C]/5 text-[#0C0C0C]/70 border border-[#0C0C0C]/15">
                          {domain.tag}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {domain.skills.map((skill, idx) => {
                          const isPrimary = idx < 3;
                          return (
                            <span
                              key={skill}
                              className={`rounded-full px-3 sm:px-3.5 py-1 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-default max-w-full break-words ${
                                isPrimary
                                  ? 'bg-[#0C0C0C] text-white border border-[#0C0C0C] shadow-xs'
                                  : 'border border-[#0C0C0C]/20 text-[#0C0C0C] hover:bg-[#0C0C0C] hover:text-white'
                              }`}
                            >
                              {skill}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import {
  Trophy,
  GitBranch,
  Sparkles,
  Award,
} from 'lucide-react';
import FadeIn from './FadeIn';

const achievements = [
  {
    icon: Trophy,
    accent: 'text-amber-400 border-amber-400/25 bg-amber-500/10',
    title: '1700+ LeetCode Rating',
    desc: '500+ DSA problems solved across LeetCode, GeeksforGeeks & Codeforces',
  },
  {
    icon: GitBranch,
    accent: 'text-cyan-400 border-cyan-400/25 bg-cyan-500/10',
    title: 'Open Source Contributor',
    desc: 'Contributed bug fixes to Android Camera module and RAG pipeline',
  },
  {
    icon: Sparkles,
    accent: 'text-blue-400 border-blue-400/25 bg-blue-500/10',
    title: 'Google AI Essentials',
    desc: 'Certified by Google in Generative AI systems & prompt engineering',
  },
  {
    icon: Award,
    accent: 'text-purple-400 border-purple-400/25 bg-purple-500/10',
    title: 'GitHub Foundations',
    desc: 'Certified by GitHub Education & GUVI Java Programming',
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative bg-[#0C0C0C] text-[#D7E2EA] border-t border-white/10 px-4 sm:px-8 md:px-10 py-16 sm:py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <FadeIn delay={0} y={32}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(2.3rem, 9vw, 128px)' }}
            >
              Achievements
            </h2>
          </FadeIn>
          <FadeIn delay={0.1} y={18}>
            <p className="font-[var(--font-cursive)] italic font-semibold text-lg sm:text-xl md:text-2xl tracking-wide text-[#BBCCD7]/90 mt-4 max-w-2xl mx-auto">
              Competitive programming, open source contributions, and verified certifications.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {achievements.map((item, idx) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.title} delay={0.1 + idx * 0.06} y={20}>
                <article className="h-full rounded-[22px] sm:rounded-[26px] border border-white/12 bg-zinc-950/90 p-5 sm:p-6 hover:border-white/25 transition-colors flex flex-col gap-3.5">
                  <div
                    aria-hidden="true"
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${item.accent}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm sm:text-base leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

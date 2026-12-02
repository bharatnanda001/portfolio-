'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  FileText,
  Copy,
  Check,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Quote,
} from 'lucide-react';
import FadeIn from './FadeIn';
import { ContactButton, LiveProjectButton } from './Buttons';
import GalaxyBackground from './GalaxyBackground';

const motivationalQuotes = [
  'Stay silent, work hard, and let your success make the noise.',
  'Your biggest competition is the person you see in the mirror every day.',
  'Never beg for respect. Build yourself so strong that respect comes naturally.',
  'Your roots may be in the soil, but your dreams should touch the sky.',
  'Fall seven times, rise eight. Giving up was never in your blood.',
  "Don't compete with the world. Become better than the person you were yesterday.",
  'Let them doubt you. Your success will be the answer they never expected.',
  'Discipline will take you places where motivation alone never could.',
  "Bad times don't break strong people; they reveal who they really are.",
  'Never forget your roots when you reach the heights you once dreamed of.',
  "Your past doesn't define you, your decisions today shape your tomorrow.",
  "We don't wait for opportunities; we create our own path and make history.",
];

function GithubIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const RESUME_URL = 'https://drive.google.com/drive/folders/11SBFpfS5OMElKp8RXitH2MGMO3mWVqoS';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [quoteIdx, setQuoteIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % motivationalQuotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevQuote = () => {
    setQuoteIdx((prev) => (prev - 1 + motivationalQuotes.length) % motivationalQuotes.length);
  };

  const nextQuote = () => {
    setQuoteIdx((prev) => (prev + 1) % motivationalQuotes.length);
  };

  const handleCopy = (value: string, key: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Hello Bharat,\n\n${form.message}\n\n---\nSender: ${form.name}\nEmail: ${form.email}`
    );
    window.location.href = `mailto:bharatnanda184@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#0C0C0C] border-t border-[#D7E2EA]/15 px-5 sm:px-8 md:px-10 py-24 sm:py-32 overflow-hidden"
    >
      <GalaxyBackground />
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left: Heading & Subtitle */}
          <div className="lg:col-span-7">
            <FadeIn delay={0} y={40}>
              <h2
                className="hero-heading font-black uppercase leading-none tracking-tight"
                style={{ fontSize: 'clamp(2.8rem, 8vw, 112px)' }}
              >
                Let’s work together.
              </h2>
            </FadeIn>

            <FadeIn delay={0.1} y={20}>
              <p className="text-[#D7E2EA]/80 max-w-2xl text-base sm:text-lg mt-4">
                I&apos;m actively looking for Software Engineering and AI Engineer opportunities. Reach out directly or drop a message through the form.
              </p>
            </FadeIn>
          </div>

          {/* Right: Interactive 12-Quote Motivational Card in Empty Header Space */}
          <div className="lg:col-span-5">
            <FadeIn delay={0.2} y={24}>
              <div className="relative rounded-[28px] border border-white/15 bg-zinc-950/75 backdrop-blur-md p-6 sm:p-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br from-blue-500/20 via-indigo-500/10 to-red-500/15 blur-2xl"
                />

                <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-blue-300">
                    <Quote className="w-3.5 h-3.5 text-red-400" />
                    <span>Daily Mindset</span>
                  </span>
                  <span className="text-[11px] font-mono text-[#D7E2EA]/60">
                    {String(quoteIdx + 1).padStart(2, '0')} / {motivationalQuotes.length}
                  </span>
                </div>

                <div className="relative z-10 min-h-[84px] sm:min-h-[96px] flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={quoteIdx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                      className="font-[var(--font-cursive)] italic font-semibold text-xl sm:text-2xl text-[#D7E2EA] leading-relaxed tracking-wide"
                    >
                      &ldquo;{motivationalQuotes[quoteIdx]}&rdquo;
                    </motion.p>
                  </AnimatePresence>
                </div>

                <div className="relative z-10 mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    {motivationalQuotes.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setQuoteIdx(i)}
                        aria-label={`Show quote ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          i === quoteIdx
                            ? 'w-5 bg-gradient-to-r from-blue-400 to-red-400'
                            : 'w-1.5 bg-white/20 hover:bg-white/45'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={prevQuote}
                      aria-label="Previous quote"
                      className="p-1.5 rounded-full border border-white/15 bg-white/5 text-[#D7E2EA]/80 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextQuote}
                      aria-label="Next quote"
                      className="p-1.5 rounded-full border border-white/15 bg-white/5 text-[#D7E2EA]/80 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16">
          {/* Left Column: Direct Channels & Resume */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-4">
              {/* Email */}
              <FadeIn delay={0.15} y={20}>
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D7E2EA]/20 bg-[#121212] px-5 py-4 hover:border-[#D7E2EA]/50 transition-colors">
                  <a
                    href="mailto:bharatnanda184@gmail.com"
                    className="flex items-center gap-3.5 text-[#D7E2EA] hover:opacity-80 transition-opacity truncate"
                  >
                    <Mail className="w-5 h-5 shrink-0 text-[#BBCCD7]" />
                    <span className="text-sm sm:text-base font-medium truncate">
                      bharatnanda184@gmail.com
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('bharatnanda184@gmail.com', 'email')}
                    aria-label="Copy Email"
                    className="p-2 rounded-xl border border-[#D7E2EA]/20 text-[#D7E2EA]/80 hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </FadeIn>

              {/* Phone */}
              <FadeIn delay={0.2} y={20}>
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D7E2EA]/20 bg-[#121212] px-5 py-4 hover:border-[#D7E2EA]/50 transition-colors">
                  <a
                    href="tel:+918607728601"
                    className="flex items-center gap-3.5 text-[#D7E2EA] hover:opacity-80 transition-opacity truncate"
                  >
                    <Phone className="w-5 h-5 shrink-0 text-[#BBCCD7]" />
                    <span className="text-sm sm:text-base font-medium truncate">
                      +91 86077 28601
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('+91 86077 28601', 'phone')}
                    aria-label="Copy Phone"
                    className="p-2 rounded-xl border border-[#D7E2EA]/20 text-[#D7E2EA]/80 hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedKey === 'phone' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </FadeIn>

              {/* GitHub */}
              <FadeIn delay={0.25} y={20}>
                <a
                  href="https://github.com/bharatnanda001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#D7E2EA]/20 bg-[#121212] px-5 py-4 text-[#D7E2EA] hover:border-[#D7E2EA]/50 transition-colors"
                >
                  <div className="flex items-center gap-3.5 truncate">
                    <GithubIcon className="w-5 h-5 shrink-0 text-[#BBCCD7]" />
                    <span className="text-sm sm:text-base font-medium truncate">
                      github.com/bharatnanda001
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#D7E2EA]/70" />
                </a>
              </FadeIn>

              {/* LinkedIn */}
              <FadeIn delay={0.3} y={20}>
                <a
                  href="https://linkedin.com/in/bharat-nanda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#D7E2EA]/20 bg-[#121212] px-5 py-4 text-[#D7E2EA] hover:border-[#D7E2EA]/50 transition-colors"
                >
                  <div className="flex items-center gap-3.5 truncate">
                    <LinkedinIcon className="w-5 h-5 shrink-0 text-[#BBCCD7]" />
                    <span className="text-sm sm:text-base font-medium truncate">
                      linkedin.com/in/bharat-nanda
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#D7E2EA]/70" />
                </a>
              </FadeIn>
            </div>

            <FadeIn delay={0.35} y={20}>
              <LiveProjectButton
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume (Google Drive) [PDF]</span>
              </LiveProjectButton>
            </FadeIn>
          </div>

          {/* Right Column: Direct Message Form */}
          <div className="lg:col-span-7">
            <FadeIn delay={0.2} y={25}>
              <div className="rounded-[36px] border-2 border-[#D7E2EA]/30 bg-[#121212] p-6 sm:p-10">
                <h3 className="uppercase font-bold tracking-wider text-[#D7E2EA] text-xl mb-6">
                  Send a Direct Message
                </h3>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="text-xs uppercase tracking-widest text-[#D7E2EA]/70 font-medium"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Alex Smith"
                      className="w-full bg-[#0C0C0C] border border-[#D7E2EA]/25 focus:border-[#D7E2EA] rounded-2xl px-5 py-4 text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 outline-none transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="text-xs uppercase tracking-widest text-[#D7E2EA]/70 font-medium"
                    >
                      Your Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full bg-[#0C0C0C] border border-[#D7E2EA]/25 focus:border-[#D7E2EA] rounded-2xl px-5 py-4 text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 outline-none transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-message"
                      className="text-xs uppercase tracking-widest text-[#D7E2EA]/70 font-medium"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Hi Bharat, I'd love to connect regarding an opportunity or project..."
                      className="w-full bg-[#0C0C0C] border border-[#D7E2EA]/25 focus:border-[#D7E2EA] rounded-2xl px-5 py-4 text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                    <ContactButton type="submit" className="w-full sm:w-auto">
                      Send Message
                    </ContactButton>

                    {submitted && (
                      <span className="text-xs uppercase tracking-wider text-emerald-400 font-medium">
                        Opening your email client to send message!
                      </span>
                    )}
                  </div>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-[#D7E2EA]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs uppercase tracking-widest text-[#D7E2EA]/50">
          <span>© {new Date().getFullYear()} Bharat Nanda (BN)</span>
          <span className="inline-flex items-center gap-2.5">
            <span>AI Engineer &amp; Full Stack Developer</span>
            <span
              role="img"
              aria-label="Black Lion"
              className="text-lg leading-none grayscale brightness-75 contrast-150 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] select-none"
            >
              🦁
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}

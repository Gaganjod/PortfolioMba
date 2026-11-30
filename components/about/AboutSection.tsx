'use client';

import { motion } from 'framer-motion';
import { aboutCopy, siteConfig } from '@/lib/data/portfolio';

const PROFILE_SNAPSHOT = [
  { label: 'Education', value: 'MBA (Ongoing) · BBA 9.06 CGPA' },
  { label: 'Credential', value: 'CFI FPAP · 88%' },
  { label: 'Focus', value: 'FP&A · Modeling · Forecasting' },
  { label: 'Location', value: siteConfig.location },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-slate-800/70 bg-[#050915] py-20 sm:py-24"
    >
      {/* Subtle Asymmetric Wireframe Accent */}
      <div
        className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full border border-blue-500/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 top-32 h-72 w-72 rounded-full border border-cyan-400/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Asymmetric Editorial Column */}
          <div className="space-y-6 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono-tabular text-xs tracking-[0.26em] text-cyan-400 uppercase">
                {aboutCopy.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]">
                {aboutCopy.heading}
              </h2>
            </motion.div>

            {/* Analytical Horizon Visual */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel relative overflow-hidden rounded-2xl p-5"
            >
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <span className="font-mono-tabular text-[11px] tracking-[0.2em] text-slate-400 uppercase">
                  Analytical Lens
                </span>
                <span className="font-mono-tabular text-[11px] text-cyan-400">
                  FP&amp;A · STRATEGY
                </span>
              </div>
              <svg
                viewBox="0 0 320 110"
                className="mt-4 h-24 w-full"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="aboutWave" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                  <linearGradient id="aboutFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="30" x2="320" y2="30" stroke="#1e293b" strokeDasharray="3 4" />
                <line x1="0" y1="65" x2="320" y2="65" stroke="#1e293b" strokeDasharray="3 4" />
                <path
                  d="M8 88 C52 84, 72 52, 118 56 C164 60, 192 26, 240 28 C275 30, 295 14, 314 10 L314 104 L8 104 Z"
                  fill="url(#aboutFill)"
                />
                <path
                  d="M8 88 C52 84, 72 52, 118 56 C164 60, 192 26, 240 28 C275 30, 295 14, 314 10"
                  stroke="url(#aboutWave)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="118" cy="56" r="3.5" fill="#60a5fa" />
                <circle cx="240" cy="28" r="3.5" fill="#22d3ee" />
                <circle cx="314" cy="10" r="4" fill="#22d3ee" />
              </svg>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Connecting financial discipline, operational execution, and structured business storytelling.
              </p>
            </motion.div>

            {/* Verified Profile Snapshot Grid */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {PROFILE_SNAPSHOT.map((item) => (
                <div
                  key={item.label}
                  className="glass-panel rounded-2xl px-4 py-3.5"
                >
                  <p className="font-mono-tabular text-[10px] tracking-[0.18em] text-cyan-400/90 uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-100">
                    {item.value}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Narrative + Core FP&A Disciplines */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-relaxed"
            >
              {aboutCopy.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'text-xl font-medium text-slate-100 sm:text-2xl sm:leading-snug'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </motion.div>

            {/* Core FP&A Disciplines */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {aboutCopy.highlights.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-panel group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular rounded-md border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-cyan-300">
                      {item.code}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-600 transition-colors group-hover:bg-cyan-400" />
                  </div>
                  <h3 className="font-display mt-3.5 text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

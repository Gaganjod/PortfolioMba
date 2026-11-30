'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';
import { heroCopy, siteConfig } from '@/lib/data/portfolio';
import { MagneticWrapper } from '@/components/ui/MagneticButton';
import { LinkedInIcon } from '@/components/ui/LinkedInIcon';

const FinancialUniverseCanvas = dynamic(
  () =>
    import('@/components/3d/FinancialUniverseCanvas').then(
      (mod) => mod.FinancialUniverseCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(37,99,235,0.22)_0%,rgba(4,7,17,0)_62%)]"
        aria-hidden="true"
      />
    ),
  }
);

export function HeroSection() {
  const availabilityText = siteConfig.availability.isActiveJobSearchConfigured
    ? siteConfig.availability.configuredLabel
    : siteConfig.availability.statusLabel;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#040711] pt-24 pb-12 sm:pt-28 sm:pb-24"
    >
      {/* Subtle architectural coordinate backdrop */}
      <div className="financial-grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_68%_45%,black_25%,transparent_80%)]" />

      {/* Atmospheric radial light pools */}
      <div
        className="pointer-events-none absolute -left-32 top-1/4 h-[460px] w-[460px] rounded-full bg-blue-600/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[8%] top-[20%] h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-[140px]"
        aria-hidden="true"
      />

      {/* Interactive 3D Financial Universe */}
      <FinancialUniverseCanvas />

      {/* Readability Scrim on Left Editorial Column */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#040711]/95 via-[#040711]/82 to-[#040711]/35 lg:w-[62%] lg:via-[#040711]/75 lg:to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          {/* Professional Status Indicator (does not claim active availability unless configured) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-slate-700/70 bg-slate-900/65 px-3.5 py-1.5 backdrop-blur-md"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                siteConfig.availability.isActiveJobSearchConfigured
                  ? 'bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)]'
                  : 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.75)]'
              }`}
            />
            <span className="font-mono-tabular text-[11px] font-medium tracking-[0.14em] text-slate-300 uppercase">
              {availabilityText}
            </span>
          </motion.div>

          {/* Monumental Typographic Stack */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono-tabular mb-3 text-xs tracking-[0.28em] text-blue-400/90 uppercase">
              {heroCopy.eyebrow}
            </p>
            <h1 className="font-display tracking-[-0.035em] text-white">
              <span className="block text-5xl font-bold leading-[0.94] sm:text-7xl lg:text-[5.5rem]">
                {siteConfig.firstName}
              </span>
              <span className="block text-5xl font-bold leading-[0.96] text-slate-200 sm:text-7xl lg:text-[5.5rem]">
                {siteConfig.lastName}
              </span>
              <span className="mt-3 block bg-gradient-to-r from-blue-400 via-cyan-300 to-slate-200 bg-clip-text text-xl font-semibold tracking-[0.24em] text-transparent sm:text-2xl lg:text-[1.7rem]">
                {siteConfig.title}
              </span>
            </h1>
          </motion.div>

          {/* Supporting Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 space-y-3"
          >
            <p className="max-w-2xl text-lg font-medium leading-relaxed text-slate-100 sm:text-xl">
              {heroCopy.supportingHeadline}
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {heroCopy.supportingDescription}
            </p>
          </motion.div>

          {/* Action Bar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticWrapper>
              <button
                type="button"
                onClick={() => scrollToSection('insights')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(37,99,235,0.65)] transition-all duration-300 hover:from-blue-500 hover:to-cyan-500 hover:shadow-[0_16px_38px_-6px_rgba(34,211,238,0.45)]"
              >
                <span>{heroCopy.ctas.primary}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href={siteConfig.resumePdfPath}
                download={siteConfig.resumeFileName}
                className="group inline-flex items-center gap-2.5 rounded-full border border-slate-700/80 bg-slate-900/70 px-5 py-3.5 text-sm font-medium text-slate-100 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/60 hover:bg-slate-800/80 hover:text-white"
              >
                <Download className="h-4 w-4 text-cyan-400 transition-transform duration-300 group-hover:translate-y-0.5" />
                <span>{heroCopy.ctas.secondary}</span>
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-700/70 hover:bg-slate-900/50 hover:text-white"
              >
                <span>{heroCopy.ctas.tertiary}</span>
              </button>
            </MagneticWrapper>
          </motion.div>

          {/* Direct Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.44 }}
            className="mt-8 flex items-center gap-4 border-t border-slate-800/80 pt-6"
          >
            <span className="font-mono-tabular text-[11px] tracking-[0.2em] text-slate-500 uppercase">
              Direct Channels
            </span>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with Dinkar Samyal on LinkedIn (opens in a new tab)"
              className="group flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-900/75 text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/60 hover:text-blue-400 hover:shadow-[0_0_20px_rgba(59,130,246,0.28)]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label={`Email Dinkar Samyal at ${siteConfig.email}`}
              className="group flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-900/75 text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hidden text-xs text-slate-400 transition hover:text-slate-200 sm:inline"
            >
              {siteConfig.email}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll down to About section"
        className="group relative z-10 mx-auto mt-10 flex flex-col items-center gap-2 text-slate-400 transition hover:text-cyan-300 sm:mt-0 sm:absolute sm:bottom-7 sm:left-1/2 sm:-translate-x-1/2"
      >
        <span className="font-mono-tabular text-[10px] tracking-[0.26em] uppercase">
          Explore Universe
        </span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-slate-700/80 p-1.5 transition group-hover:border-cyan-400/60">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-cyan-400"
          />
        </span>
        <ArrowDown className="h-3 w-3 opacity-60 transition group-hover:translate-y-0.5" />
      </button>
    </section>
  );
}

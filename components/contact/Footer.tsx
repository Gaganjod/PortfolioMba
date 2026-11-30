'use client';

import { ArrowUp, Mail, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/data/portfolio';
import { LinkedInIcon } from '@/components/ui/LinkedInIcon';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-800/80 bg-[#03050d] pt-12 pb-[max(3rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Identity & Animated Financial Horizon Signal */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="font-display text-lg font-bold tracking-wide text-white">
                {siteConfig.name}
              </span>
              <span className="font-mono-tabular rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-[10px] tracking-[0.16em] text-cyan-300 uppercase">
                {siteConfig.title}
              </span>
            </div>

            {/* Subtle Animated Financial Sparkline Visual */}
            <div className="flex items-center gap-3 pt-1">
              <svg
                viewBox="0 0 120 22"
                className="h-5 w-28"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 17 L20 14 L34 16 L52 9 L68 12 L88 5 L104 7 L116 2"
                  stroke="#3b82f6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="116" cy="2" r="2.2" fill="#22d3ee" className="animate-pulse" />
              </svg>
              <span className="font-mono-tabular text-[11px] tracking-[0.16em] text-slate-500 uppercase">
                {siteConfig.conceptTitle}
              </span>
            </div>
          </div>

          {/* Direct Links & Back-to-top */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile of Dinkar Samyal (opens in a new tab)"
              className="group inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs text-slate-300 transition hover:border-blue-400/60 hover:text-white"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-blue-400 transition group-hover:scale-110 group-hover:text-cyan-300" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs text-slate-300 transition hover:border-cyan-400/60 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-cyan-400" />
              <span>{siteConfig.email}</span>
            </a>

            <a
              href={siteConfig.phoneHref}
              className="font-mono-tabular inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs text-slate-300 transition hover:border-blue-400/60 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-blue-400" />
              <span>{siteConfig.phone}</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-300"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Finance Analyst · {siteConfig.location}.
          </p>
          <p>
            Financial insights showcase uses clearly labeled illustrative sample data.
          </p>
        </div>
      </div>
    </footer>
  );
}

'use client';

import { useState } from 'react';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';
import { primaryCertification } from '@/lib/data/portfolio';

export function CertificationsSection() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -y * 7,
      ry: x * 9,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="certifications"
      className="relative overflow-hidden border-t border-slate-800/70 bg-[#040711] py-24 sm:py-32"
    >
      {/* Ambient Radial Halo */}
      <div
        className="pointer-events-none absolute right-[10%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-cyan-500/8 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs tracking-[0.26em] text-cyan-400 uppercase">
              06 · CERTIFICATIONS
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Specialized FP&amp;A Credential.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Intensive applied training in financial modeling, forecasting, variance diagnostics, and visual executive storytelling.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Interactive Metallic Credential Card */}
          <div className="lg:col-span-6" style={{ perspective: '1200px' }}>
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition:
                  tilt.rx === 0 && tilt.ry === 0
                    ? 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'transform 120ms ease-out',
              }}
              className="relative overflow-hidden rounded-3xl border border-blue-400/35 bg-gradient-to-br from-[#0c1836] via-[#070e22] to-[#040711] p-7 shadow-[0_28px_70px_-20px_rgba(37,99,235,0.45)] sm:p-10"
            >
              {/* Subtle Corner Geometric Frame */}
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-cyan-400/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 rounded-full border border-blue-400/20"
                aria-hidden="true"
              />

              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-500/10 text-cyan-300">
                    <Award className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-mono-tabular text-[11px] tracking-[0.22em] text-cyan-400 uppercase">
                      {primaryCertification.issuerShort} · Credential
                    </p>
                    <p className="font-display text-lg font-bold text-white">
                      {primaryCertification.issuer}
                    </p>
                  </div>
                </div>

                <span className="font-mono-tabular rounded-full border border-blue-400/40 bg-blue-500/15 px-3 py-1 text-xs font-semibold tracking-wider text-blue-200">
                  {primaryCertification.credentialAcronym}
                </span>
              </div>

              <div className="mt-8 border-y border-slate-800/90 py-6">
                <h3 className="font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                  {primaryCertification.title}
                </h3>
                <p className="font-mono-tabular mt-3 text-xs tracking-[0.18em] text-slate-400 uppercase">
                  {primaryCertification.duration}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono-tabular text-[11px] tracking-[0.18em] text-slate-400 uppercase">
                    {primaryCertification.overallScoreLabel}
                  </p>
                  <p className="font-mono-tabular mt-1 bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-4xl font-bold text-transparent">
                    {primaryCertification.overallScoreValue}
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/75 px-4 py-2 text-xs text-slate-300">
                  <ShieldCheck className="h-4 w-4 text-cyan-400" />
                  <span>Applied FP&amp;A Curriculum</span>
                </div>
              </div>
            </div>
          </div>

          {/* Demonstrated Capabilities */}
          <div className="space-y-4 lg:col-span-6">
            <p className="font-mono-tabular text-xs tracking-[0.2em] text-slate-400 uppercase">
              Demonstrated &amp; Applied Capabilities
            </p>
            <div className="grid grid-cols-1 gap-3.5">
              {primaryCertification.capabilities.map((cap, idx) => (
                <div
                  key={cap}
                  className="glass-panel group flex items-start gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40"
                >
                  <span className="font-mono-tabular flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/10 text-xs font-semibold text-cyan-300">
                    0{idx + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                      {cap}
                    </p>
                  </div>
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400 opacity-75 transition group-hover:text-cyan-400 group-hover:opacity-100" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

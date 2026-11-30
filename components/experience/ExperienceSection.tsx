'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building2, CheckCircle2, Layers } from 'lucide-react';
import { experiences } from '@/lib/data/portfolio';

export function ExperienceSection() {
  const [activeFocus, setActiveFocus] = useState<Record<string, number>>({
    healthyfurever: 0,
    iocl: 0,
  });

  return (
    <section
      id="experience"
      className="relative border-t border-slate-800/70 bg-[#040711] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs tracking-[0.26em] text-cyan-400 uppercase">
              02 · EXPERIENCE
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Operational Execution &amp; Research.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Hands-on venture building from incorporation to operations, grounded by structured institutional research.
          </p>
        </div>

        {/* Interactive Timeline Spine */}
        <div className="relative mt-12 space-y-8 pl-6 sm:pl-10">
          {/* Vertical Illuminated Line */}
          <div
            className="absolute bottom-4 left-[7px] top-4 w-[1px] bg-gradient-to-b from-cyan-400 via-blue-500/50 to-slate-800 sm:left-[15px]"
            aria-hidden="true"
          />

          {experiences.map((exp, expIdx) => {
            const selectedFocusIdx = activeFocus[exp.id] ?? 0;

            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.55,
                  delay: expIdx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  className={`absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border sm:-left-[33px] ${
                    expIdx === 0
                      ? 'border-cyan-400 bg-[#040711] shadow-[0_0_16px_rgba(34,211,238,0.65)]'
                      : 'border-blue-400/70 bg-[#040711] shadow-[0_0_12px_rgba(59,130,246,0.45)]'
                  }`}
                  aria-hidden="true"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      expIdx === 0 ? 'bg-cyan-400' : 'bg-blue-400'
                    }`}
                  />
                </span>

                <div className="glass-panel group rounded-3xl p-6 transition-all duration-300 hover:border-blue-400/35 sm:p-8 lg:p-10">
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    {/* Left Story Summary */}
                    <div className="lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono-tabular rounded-full border border-blue-500/35 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-cyan-300">
                          EXPERIENCE {exp.index}
                        </span>
                        {exp.context && (
                          <span className="font-mono-tabular rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-[11px] tracking-[0.12em] text-slate-300 uppercase">
                            {exp.context}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display mt-5 text-2xl font-bold text-white sm:text-3xl">
                        {exp.company}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-medium text-blue-300">
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase className="h-4 w-4 text-cyan-400" />
                          {exp.position}
                        </span>
                        {exp.department && (
                          <span className="inline-flex items-center gap-1.5 text-sm text-slate-400">
                            <Building2 className="h-3.5 w-3.5 text-slate-500" />
                            {exp.department}
                          </span>
                        )}
                      </div>

                      <p className="font-mono-tabular mt-3 text-xs tracking-[0.16em] text-slate-400 uppercase">
                        {exp.duration}
                      </p>

                      {/* Interactive Domain Chips */}
                      <div className="mt-6">
                        <p className="font-mono-tabular mb-2.5 flex items-center gap-1.5 text-[11px] tracking-[0.16em] text-slate-500 uppercase">
                          <Layers className="h-3.5 w-3.5 text-blue-400" />
                          Scope Pillars
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {exp.focusAreas.map((area, areaIdx) => {
                            const active = selectedFocusIdx === areaIdx;
                            return (
                              <button
                                key={area}
                                type="button"
                                onClick={() =>
                                  setActiveFocus((prev) => ({
                                    ...prev,
                                    [exp.id]: areaIdx,
                                  }))
                                }
                                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                                  active
                                    ? 'border border-cyan-400/60 bg-cyan-500/15 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.18)]'
                                    : 'border border-slate-800 bg-slate-900/65 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                                }`}
                              >
                                {area}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Right Responsibilities Breakdown */}
                    <div className="flex flex-col justify-center border-t border-slate-800/80 pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                      {exp.leadIn && (
                        <p className="mb-4 text-sm font-medium tracking-wide text-slate-300">
                          {exp.leadIn}
                        </p>
                      )}
                      <ul className="space-y-3.5">
                        {exp.responsibilities.map((item, rIdx) => {
                          const highlighted =
                            exp.id === 'healthyfurever' && selectedFocusIdx === rIdx;

                          return (
                            <li
                              key={item}
                              onMouseEnter={() => {
                                if (exp.id === 'healthyfurever') {
                                  setActiveFocus((prev) => ({
                                    ...prev,
                                    [exp.id]: rIdx,
                                  }));
                                }
                              }}
                              className={`flex items-start gap-3.5 rounded-xl border px-4 py-3 transition-all duration-200 ${
                                highlighted
                                  ? 'border-blue-400/40 bg-blue-950/35 text-white'
                                  : 'border-slate-800/60 bg-slate-900/35 text-slate-300 hover:border-slate-700'
                              }`}
                            >
                              <CheckCircle2
                                className={`mt-0.5 h-4 w-4 shrink-0 transition-colors ${
                                  highlighted ? 'text-cyan-400' : 'text-blue-400/80'
                                }`}
                              />
                              <span className="text-sm leading-relaxed sm:text-[15px]">
                                {item}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

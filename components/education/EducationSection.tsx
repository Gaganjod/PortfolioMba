'use client';

import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { educationList } from '@/lib/data/portfolio';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative border-t border-slate-800/70 bg-[#060b19] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading with Clean Divider */}
        <div>
          <p className="font-mono-tabular text-xs tracking-[0.26em] text-cyan-400 uppercase">
            03 · ACADEMIC RECORD
          </p>
          <div className="mt-3 flex items-center gap-4">
            <GraduationCap className="h-7 w-7 text-blue-400" aria-hidden="true" />
            <h2 className="font-display text-3xl font-bold tracking-wide text-white uppercase sm:text-5xl">
              EDUCATION
            </h2>
          </div>
          <div className="mt-5 h-[1px] w-full bg-gradient-to-r from-cyan-400/70 via-blue-500/45 to-slate-800" />
        </div>

        {/* Clean Two-Column Timeline Matching Resume Structure */}
        <div className="relative mt-10 pl-6 sm:pl-9">
          {/* Animated Vertical Timeline Line */}
          <div
            className="absolute bottom-5 left-[7px] top-5 w-[1px] bg-gradient-to-b from-cyan-400 via-blue-500/50 to-slate-800 sm:left-[11px]"
            aria-hidden="true"
          />

          <div className="space-y-5">
            {educationList.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-panel group relative rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/45 sm:px-8 sm:py-7"
              >
                {/* Timeline Node */}
                <span
                  className={`absolute -left-[25px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border sm:-left-[34px] ${
                    idx === 0
                      ? 'border-cyan-400 bg-[#060b19] shadow-[0_0_14px_rgba(34,211,238,0.65)]'
                      : 'border-blue-400/75 bg-[#060b19] shadow-[0_0_10px_rgba(59,130,246,0.4)]'
                  }`}
                  aria-hidden="true"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      idx === 0 ? 'bg-cyan-400' : 'bg-blue-400'
                    }`}
                  />
                </span>

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  {/* Left: Institution & Degree */}
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {edu.institution}
                    </h3>
                    <p className="text-base text-slate-300 sm:text-lg">
                      {edu.degree}
                    </p>
                  </div>

                  {/* Right: Duration & Overall CGPA */}
                  <div className="flex flex-col gap-1 sm:items-end sm:text-right">
                    <p className="font-mono-tabular text-sm font-semibold text-white sm:text-base">
                      {edu.duration}
                    </p>
                    {edu.metricLabel && edu.metricValue && (
                      <p className="font-mono-tabular text-sm font-semibold text-cyan-300 sm:text-base">
                        {edu.metricLabel}: {edu.metricValue}
                      </p>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

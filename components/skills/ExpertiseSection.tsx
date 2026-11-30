'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import { skillCategories } from '@/lib/data/portfolio';

const CONSTELLATION_EDGES: Array<[string, string]> = [
  ['advanced-excel', 'data-analysis'],
  ['data-analysis', 'financial-modeling'],
  ['advanced-excel', 'financial-modeling'],
  ['financial-modeling', 'scenario-analysis'],
  ['financial-modeling', 'variance-analysis'],
  ['data-analysis', 'variance-analysis'],
  ['variance-analysis', 'dashboards'],
  ['scenario-analysis', 'dashboards'],
];

export function ExpertiseSection() {
  const [selectedId, setSelectedId] = useState<string>(skillCategories[0].id);
  const selected =
    skillCategories.find((item) => item.id === selectedId) ?? skillCategories[0];

  const isConnected = (id: string) =>
    id === selected.id ||
    CONSTELLATION_EDGES.some(
      ([a, b]) => (a === selected.id && b === id) || (b === selected.id && a === id)
    );

  return (
    <section
      id="expertise"
      className="relative overflow-hidden border-t border-slate-800/70 bg-[#040711] py-24 sm:py-32"
    >
      {/* Ambient Radial Illumination */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/8 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs tracking-[0.26em] text-cyan-400 uppercase">
              04 · FINANCIAL EXPERTISE
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              The Analytical Constellation.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Select or hover any discipline node to inspect how spreadsheet engineering, modeling, variance diagnostics, and executive reporting interlock.
          </p>
        </div>

        {/* Interactive Constellation + Live Capability Inspector */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Spatial Skill Constellation */}
          <div className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <span className="font-mono-tabular text-[11px] tracking-[0.2em] text-slate-400 uppercase">
                FP&amp;A Capability Topology
              </span>
              <span className="font-mono-tabular text-[10px] text-cyan-400 sm:text-[11px]">
                6 INTERLOCKED DISCIPLINES
              </span>
            </div>

            {/* Mobile-First Touch Node Topology (< 640px) */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:hidden">
              {skillCategories.map((cat) => {
                const isSelected = cat.id === selected.id;
                const linked = isConnected(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedId(cat.id)}
                    className={`flex min-h-[68px] flex-col justify-between rounded-2xl border p-3 text-left transition-all ${
                      isSelected
                        ? 'border-cyan-400/80 bg-[#0b1734]/95 shadow-[0_0_24px_rgba(34,211,238,0.28)]'
                        : linked
                          ? 'border-blue-400/45 bg-slate-900/80'
                          : 'border-slate-800/90 bg-slate-950/75 opacity-75'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-[10px] tracking-[0.14em] text-slate-400">
                        {cat.code}
                      </span>
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: cat.accentColor,
                          boxShadow: isSelected ? `0 0 10px ${cat.accentColor}` : 'none',
                        }}
                      />
                    </div>
                    <p className="font-display mt-1.5 text-xs font-bold leading-snug text-white">
                      {cat.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Spatial SVG Constellation (>= 640px) */}
            <div className="relative mt-4 hidden aspect-[16/11] w-full min-h-[290px] sm:block">
              {/* SVG Connection Matrix */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="h-full w-full"
                aria-hidden="true"
              >
                {/* Orbital rings */}
                <circle
                  cx="50"
                  cy="50"
                  r="34"
                  fill="none"
                  stroke="rgba(59,130,246,0.12)"
                  strokeWidth="0.35"
                  strokeDasharray="1.2 1.2"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="20"
                  fill="none"
                  stroke="rgba(34,211,238,0.1)"
                  strokeWidth="0.3"
                />

                {CONSTELLATION_EDGES.map(([fromId, toId]) => {
                  const from = skillCategories.find((s) => s.id === fromId);
                  const to = skillCategories.find((s) => s.id === toId);
                  if (!from || !to) return null;
                  const activeEdge =
                    fromId === selected.id || toId === selected.id;

                  return (
                    <line
                      key={`${fromId}-${toId}`}
                      x1={from.coords.x}
                      y1={from.coords.y}
                      x2={to.coords.x}
                      y2={to.coords.y}
                      stroke={activeEdge ? '#22d3ee' : 'rgba(148,163,184,0.22)'}
                      strokeWidth={activeEdge ? 0.55 : 0.25}
                      strokeOpacity={activeEdge ? 0.85 : 0.45}
                    />
                  );
                })}
              </svg>

              {/* Interactive Floating Nodes */}
              {skillCategories.map((cat) => {
                const isSelected = cat.id === selected.id;
                const linked = isConnected(cat.id);

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedId(cat.id)}
                    onMouseEnter={() => setSelectedId(cat.id)}
                    style={{
                      left: `${cat.coords.x}%`,
                      top: `${cat.coords.y}%`,
                    }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-2xl px-3 py-2 text-left transition-all duration-300 sm:px-4 sm:py-2.5 ${
                      isSelected
                        ? 'z-20 scale-105 border border-cyan-400/80 bg-[#0b1734]/95 shadow-[0_0_32px_rgba(34,211,238,0.32)]'
                        : linked
                          ? 'z-10 border border-blue-400/45 bg-slate-900/85 hover:border-cyan-400/60'
                          : 'border border-slate-800/90 bg-slate-950/80 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125"
                        style={{
                          backgroundColor: cat.accentColor,
                          boxShadow: isSelected
                            ? `0 0 12px ${cat.accentColor}`
                            : 'none',
                        }}
                      />
                      <span className="font-mono-tabular text-[10px] tracking-[0.14em] text-slate-400">
                        {cat.code}
                      </span>
                    </div>
                    <p className="font-display mt-0.5 whitespace-nowrap text-[11px] font-bold tracking-wide text-white sm:text-xs">
                      {cat.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Live Capability Inspector Panel */}
          <div className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-cyan-300">
                  {selected.code}
                </span>
                <Sparkles className="h-4 w-4 text-cyan-400" />
              </div>

              <h3 className="font-display mt-5 text-2xl font-bold text-white sm:text-3xl">
                {selected.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-blue-300">
                {selected.subtitle}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selected.description}
              </p>

              {/* Core Techniques / Functions */}
              <div className="mt-6">
                <p className="font-mono-tabular mb-3 flex items-center gap-2 text-[11px] tracking-[0.18em] text-slate-400 uppercase">
                  <Layers className="h-3.5 w-3.5 text-cyan-400" />
                  Core Methods &amp; Functions
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {selected.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono-tabular rounded-xl border border-blue-500/30 bg-blue-950/50 px-3.5 py-2 text-xs font-medium text-slate-100"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <div className="mt-8 rounded-2xl border border-slate-800/90 bg-slate-900/55 p-4">
              <p className="font-mono-tabular text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                Decision Value
              </p>
              <p className="mt-1.5 flex items-start gap-2 text-sm text-slate-200">
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>{selected.analyticalOutcome}</span>
              </p>
            </div>
          </div>
        </div>

        {/* All Six Categories Interactive Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat) => {
            const active = cat.id === selected.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(cat.id)}
                className={`glass-panel group rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-0.5 ${
                  active
                    ? 'border-cyan-400/55 bg-blue-950/35 shadow-[0_12px_36px_-12px_rgba(34,211,238,0.28)]'
                    : 'hover:border-blue-400/35'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-[11px] tracking-[0.16em] text-slate-400">
                    {cat.code}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: cat.accentColor }}
                  />
                </div>
                <h3 className="font-display mt-3 text-base font-bold text-white">
                  {cat.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cat.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-slate-800 bg-slate-900/75 px-2.5 py-1 text-xs text-slate-300 transition group-hover:border-slate-700"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

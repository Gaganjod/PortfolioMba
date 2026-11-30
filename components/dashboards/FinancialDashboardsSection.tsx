'use client';

import { useEffect, useState } from 'react';
import {
  Activity,
  BarChart3,
  GitCompareArrows,
  Info,
  TrendingUp,
} from 'lucide-react';
import { SAMPLE_DATA_DISCLAIMER } from '@/lib/data/dashboards';
import { type CurrencyUnit, unitLabel } from '@/lib/utils/formatters';
import {
  BudgetVsActualPanel,
  FinancialForecastingPanel,
  KpiAnalyticsPanel,
  VarianceAnalysisPanel,
} from '@/components/dashboards/DashboardCharts';

const DASHBOARD_TABS = [
  {
    id: 'budget-actual',
    index: '01',
    title: 'Budget vs Actual',
    subtitle: 'Revenue, expense & operating profit discipline',
    icon: BarChart3,
    insight:
      'Demonstrates structured period-by-period budget tracking, highlighting how top-line capture and disciplined expense control drive net margin outperformance.',
  },
  {
    id: 'forecasting',
    index: '02',
    title: 'Financial Forecasting',
    subtitle: 'Historical trend projection & what-if scenarios',
    icon: TrendingUp,
    insight:
      'Illustrates rolling 18-month revenue and cost modeling with interactive date horizons and Base, Upside, and Conservative scenario toggles.',
  },
  {
    id: 'variance',
    index: '03',
    title: 'Variance Analysis',
    subtitle: 'Favorable vs unfavorable cost-center diagnostics',
    icon: GitCompareArrows,
    insight:
      'Separates favorable cost efficiencies from strategic overspend drivers across functional categories to focus executive action.',
  },
  {
    id: 'kpi',
    index: '04',
    title: 'KPI Analytics',
    subtitle: 'Margin health, budget utilization & growth trend',
    icon: Activity,
    insight:
      'Pairs quarterly revenue, expense, and operating profit trajectories alongside budget utilization and growth rate overlays.',
  },
] as const;

type DashboardTabId = (typeof DASHBOARD_TABS)[number]['id'];

export function FinancialDashboardsSection() {
  const [activeTab, setActiveTab] = useState<DashboardTabId>('budget-actual');
  const [unit, setUnit] = useState<CurrencyUnit>('USD');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTab =
    DASHBOARD_TABS.find((t) => t.id === activeTab) ?? DASHBOARD_TABS[0];

  return (
    <section
      id="insights"
      className="relative border-t border-slate-800/70 bg-[#050916] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tabular text-xs tracking-[0.26em] text-cyan-400 uppercase">
              05 · FINANCIAL INSIGHTS LAB
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Interactive FP&amp;A Analytics.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Four interactive analytical modules engineered to demonstrate budgeting, rolling forecasting, variance diagnostics, and KPI reporting.
            </p>
          </div>

          {/* Explicit Sample Data Disclaimer Badge */}
          <div className="inline-flex items-start gap-2.5 rounded-2xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200/95 lg:max-w-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <span>{SAMPLE_DATA_DISCLAIMER}</span>
          </div>
        </div>

        {/* Module Selector Tabs */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DASHBOARD_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`group rounded-2xl border p-4 text-left transition-all duration-300 ${
                  active
                    ? 'border-cyan-400/65 bg-blue-950/45 shadow-[0_14px_34px_-12px_rgba(34,211,238,0.28)]'
                    : 'border-slate-800/80 bg-slate-900/45 hover:border-slate-700 hover:bg-slate-900/75'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-[11px] tracking-[0.16em] text-cyan-400">
                    DASHBOARD {tab.index}
                  </span>
                  <Icon
                    className={`h-4 w-4 transition-colors ${
                      active ? 'text-cyan-300' : 'text-slate-500 group-hover:text-slate-300'
                    }`}
                  />
                </div>
                <p className="font-display mt-2.5 text-base font-bold text-white">
                  {tab.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {tab.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Analytics Workbench */}
        <div className="glass-panel mt-6 rounded-3xl p-5 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-tabular rounded-md border border-blue-500/35 bg-blue-500/10 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-blue-300 uppercase">
                  Sample Dataset
                </span>
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {currentTab.title}
                </h3>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                {currentTab.insight}
              </p>
            </div>

            {/* Currency Scale Toggle */}
            <div className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-950/80 p-1">
              {(['USD', 'INR'] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => setUnit(curr)}
                  className={`font-mono-tabular rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    unit === curr
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {unitLabel(curr)}
                </button>
              ))}
            </div>
          </div>

          {!mounted ? (
            <div className="flex h-[360px] items-center justify-center text-sm text-slate-500">
              Loading interactive analytics...
            </div>
          ) : (
            <>
              {activeTab === 'budget-actual' && <BudgetVsActualPanel unit={unit} />}
              {activeTab === 'forecasting' && <FinancialForecastingPanel unit={unit} />}
              {activeTab === 'variance' && <VarianceAnalysisPanel unit={unit} />}
              {activeTab === 'kpi' && <KpiAnalyticsPanel unit={unit} />}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

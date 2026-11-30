'use client';

import { useState } from 'react';
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  budgetVsActualMonthly,
  financialForecastSeries,
  kpiAnalyticsQuarterly,
  varianceByCategory,
} from '@/lib/data/dashboards';
import { useViewportCapabilities } from '@/lib/hooks/useViewportCapabilities';
import {
  formatSampleCurrency,
  formatSignedPercent,
  type CurrencyUnit,
} from '@/lib/utils/formatters';

interface ChartProps {
  unit: CurrencyUnit;
}

function formatAxisTick(val: number, unit: CurrencyUnit): string {
  return unit === 'USD' ? `$${val}K` : `₹${Math.round(val * 0.84)}L`;
}

interface CustomTooltipPayloadItem {
  name?: string;
  value?: number | null;
  color?: string;
  dataKey?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: CustomTooltipPayloadItem[];
  label?: string;
  unit: CurrencyUnit;
  percentKeys?: string[];
}

function SampleChartTooltip({
  active,
  payload,
  label,
  unit,
  percentKeys = [],
}: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="glass-panel rounded-xl border border-blue-400/30 bg-[#070d1f]/95 px-3.5 py-2.5 shadow-2xl">
      <p className="font-mono-tabular mb-1.5 border-b border-slate-800 pb-1 text-[11px] font-semibold tracking-wider text-slate-300 uppercase">
        {label} · Sample Data
      </p>
      <div className="space-y-1">
        {payload.map((entry, idx) => {
          if (entry.value === null || entry.value === undefined) return null;
          const isPercent = entry.dataKey ? percentKeys.includes(entry.dataKey) : false;
          return (
            <div key={`${entry.name}-${idx}`} className="flex items-center justify-between gap-5 text-xs">
              <span className="flex items-center gap-2 text-slate-300">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: entry.color || '#3b82f6' }}
                />
                {entry.name}
              </span>
              <span className="font-mono-tabular font-semibold text-white">
                {isPercent
                  ? `${Number(entry.value).toFixed(1)}%`
                  : formatSampleCurrency(Number(entry.value), unit, {
                      signed: entry.dataKey === 'varianceAmount',
                    })}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- DASHBOARD 01: BUDGET VS ACTUAL ---------------- */
export function BudgetVsActualPanel({ unit }: ChartProps) {
  const [viewMode, setViewMode] = useState<'revenue_expense' | 'net_margin'>('revenue_expense');
  const [granularity, setGranularity] = useState<'monthly' | 'quarterly'>('monthly');

  const data =
    granularity === 'monthly'
      ? budgetVsActualMonthly
      : ['Q1', 'Q2', 'Q3', 'Q4'].map((q, qIdx) => {
          const slice = budgetVsActualMonthly.slice(qIdx * 3, qIdx * 3 + 3);
          return {
            period: q,
            budgetRevenue: slice.reduce((acc, r) => acc + r.budgetRevenue, 0),
            actualRevenue: slice.reduce((acc, r) => acc + r.actualRevenue, 0),
            budgetExpenses: slice.reduce((acc, r) => acc + r.budgetExpenses, 0),
            actualExpenses: slice.reduce((acc, r) => acc + r.actualExpenses, 0),
            netBudget: slice.reduce((acc, r) => acc + r.netBudget, 0),
            netActual: slice.reduce((acc, r) => acc + r.netActual, 0),
          };
        });

  const totals = budgetVsActualMonthly.reduce(
    (acc, row) => ({
      budgetRev: acc.budgetRev + row.budgetRevenue,
      actualRev: acc.actualRev + row.actualRevenue,
      budgetExp: acc.budgetExp + row.budgetExpenses,
      actualExp: acc.actualExp + row.actualExpenses,
    }),
    { budgetRev: 0, actualRev: 0, budgetExp: 0, actualExp: 0 }
  );

  const revVariance = totals.actualRev - totals.budgetRev;
  const revVariancePct = (revVariance / totals.budgetRev) * 100;
  const expVariance = totals.budgetExp - totals.actualExp; // positive = under budget (favorable)
  const expVariancePct = (expVariance / totals.budgetExp) * 100;

  return (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4">
          <p className="font-mono-tabular text-[10px] tracking-[0.16em] text-slate-400 uppercase">
            Sample Budgeted Rev.
          </p>
          <p className="font-mono-tabular mt-1.5 text-xl font-bold text-slate-100">
            {formatSampleCurrency(totals.budgetRev, unit, { compact: true })}
          </p>
        </div>
        <div className="rounded-2xl border border-blue-500/30 bg-blue-950/25 p-4">
          <p className="font-mono-tabular text-[10px] tracking-[0.16em] text-blue-300 uppercase">
            Sample Actual Rev.
          </p>
          <div className="mt-1.5 flex items-baseline gap-2">
            <p className="font-mono-tabular text-xl font-bold text-white">
              {formatSampleCurrency(totals.actualRev, unit, { compact: true })}
            </p>
            <span className="font-mono-tabular text-xs font-semibold text-emerald-400">
              {formatSignedPercent(revVariancePct)}
            </span>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4">
          <p className="font-mono-tabular text-[10px] tracking-[0.16em] text-slate-400 uppercase">
            Sample Budgeted Exp.
          </p>
          <p className="font-mono-tabular mt-1.5 text-xl font-bold text-slate-100">
            {formatSampleCurrency(totals.budgetExp, unit, { compact: true })}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4">
          <p className="font-mono-tabular text-[10px] tracking-[0.16em] text-slate-400 uppercase">
            Sample Actual Exp.
          </p>
          <div className="mt-1.5 flex items-baseline gap-2">
            <p className="font-mono-tabular text-xl font-bold text-white">
              {formatSampleCurrency(totals.actualExp, unit, { compact: true })}
            </p>
            <span
              className={`font-mono-tabular text-xs font-semibold ${
                expVariance >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {expVariance >= 0 ? 'Under ' : 'Over '}
              {Math.abs(expVariancePct).toFixed(1)}%
            </span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setViewMode('revenue_expense')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              viewMode === 'revenue_expense'
                ? 'border border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
            }`}
          >
            Revenue vs Expenses
          </button>
          <button
            type="button"
            onClick={() => setViewMode('net_margin')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              viewMode === 'net_margin'
                ? 'border border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
            }`}
          >
            Operating Profit Comparison
          </button>
        </div>

        <div className="flex gap-1.5 rounded-full border border-slate-800 bg-slate-950/80 p-1">
          {(['monthly', 'quarterly'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setGranularity(mode)}
              className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
                granularity === mode
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="h-[260px] w-full sm:h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          {viewMode === 'revenue_expense' ? (
            <BarChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
              <XAxis dataKey="period" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => formatAxisTick(Number(v), unit)} width={56} />
              <Tooltip content={<SampleChartTooltip unit={unit} />} cursor={{ fill: 'rgba(59,130,246,0.08)' }} />
              <Bar dataKey="budgetRevenue" name="Budget Revenue" fill="#334155" radius={[4, 4, 0, 0]} />
              <Bar dataKey="actualRevenue" name="Actual Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="budgetExpenses" name="Budget Expenses" fill="#475569" radius={[4, 4, 0, 0]} />
              <Bar dataKey="actualExpenses" name="Actual Expenses" fill="#22d3ee" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : (
            <BarChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
              <XAxis dataKey="period" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => formatAxisTick(Number(v), unit)} width={56} />
              <Tooltip content={<SampleChartTooltip unit={unit} />} cursor={{ fill: 'rgba(59,130,246,0.08)' }} />
              <Bar dataKey="netBudget" name="Budget Operating Profit" fill="#475569" radius={[5, 5, 0, 0]} />
              <Bar dataKey="netActual" name="Actual Operating Profit" fill="#10b981" radius={[5, 5, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ---------------- DASHBOARD 02: FINANCIAL FORECASTING ---------------- */
export function FinancialForecastingPanel({ unit }: ChartProps) {
  const [range, setRange] = useState<'9m' | '12m' | '18m'>('18m');
  const [scenario, setScenario] = useState<'base' | 'upside' | 'conservative'>('base');

  const slicedData =
    range === '9m'
      ? financialForecastSeries.slice(5, 14)
      : range === '12m'
        ? financialForecastSeries.slice(3, 15)
        : financialForecastSeries;

  const projectedKey =
    scenario === 'upside'
      ? 'projectedRevenueUpside'
      : scenario === 'conservative'
        ? 'projectedRevenueConservative'
        : 'projectedRevenueBase';

  const latestProjected = financialForecastSeries[financialForecastSeries.length - 1];
  const endRevenue =
    scenario === 'upside'
      ? latestProjected.projectedRevenueUpside ?? 0
      : scenario === 'conservative'
        ? latestProjected.projectedRevenueConservative ?? 0
        : latestProjected.projectedRevenueBase ?? 0;
  const endExpense = latestProjected.projectedExpensesBase ?? 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4">
          <p className="font-mono-tabular text-[10px] tracking-[0.16em] text-slate-400 uppercase">
            Sample Historical Baseline (M9)
          </p>
          <p className="font-mono-tabular mt-1.5 text-xl font-bold text-slate-100">
            {formatSampleCurrency(562, unit)}
          </p>
        </div>
        <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-4">
          <p className="font-mono-tabular text-[10px] tracking-[0.16em] text-cyan-300 uppercase">
            Projected M18 Revenue ({scenario})
          </p>
          <p className="font-mono-tabular mt-1.5 text-xl font-bold text-white">
            {formatSampleCurrency(endRevenue, unit)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4">
          <p className="font-mono-tabular text-[10px] tracking-[0.16em] text-slate-400 uppercase">
            Projected M18 Expenses (Base)
          </p>
          <p className="font-mono-tabular mt-1.5 text-xl font-bold text-blue-300">
            {formatSampleCurrency(endExpense, unit)}
          </p>
        </div>
      </div>

      {/* Interactive Date Range & Scenario Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-tabular text-[11px] text-slate-400 uppercase">Scenario:</span>
          {(['base', 'upside', 'conservative'] as const).map((sc) => (
            <button
              key={sc}
              type="button"
              onClick={() => setScenario(sc)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium capitalize transition ${
                scenario === sc
                  ? 'border border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                  : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              {sc} Case
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-950/80 p-1">
          {([
            { id: '9m', label: 'Mid Window' },
            { id: '12m', label: '12M Horizon' },
            { id: '18m', label: 'Full 18M' },
          ] as const).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setRange(item.id)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                range === item.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[260px] w-full sm:h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={slicedData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="histGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="projGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
            <XAxis dataKey="period" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => formatAxisTick(Number(v), unit)} width={56} />
            <Tooltip content={<SampleChartTooltip unit={unit} />} />
            <ReferenceLine x="M9" stroke="#64748b" strokeDasharray="4 4" label={{ value: 'Forecast Start', fill: '#94a3b8', fontSize: 10, position: 'top' }} />
            <Area
              type="monotone"
              dataKey="historicalRevenue"
              name="Historical Revenue"
              stroke="#3b82f6"
              strokeWidth={2.5}
              fill="url(#histGrad)"
              connectNulls
            />
            <Area
              type="monotone"
              dataKey={projectedKey}
              name={`Projected Revenue (${scenario})`}
              stroke="#22d3ee"
              strokeDasharray="6 4"
              strokeWidth={2.5}
              fill="url(#projGrad)"
              connectNulls
            />
            <Line
              type="monotone"
              dataKey="historicalExpenses"
              name="Historical Expenses"
              stroke="#94a3b8"
              strokeWidth={1.8}
              dot={false}
              connectNulls
            />
            <Line
              type="monotone"
              dataKey="projectedExpensesBase"
              name="Projected Expenses"
              stroke="#cbd5e1"
              strokeDasharray="4 4"
              strokeWidth={1.8}
              dot={false}
              connectNulls
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ---------------- DASHBOARD 03: VARIANCE ANALYSIS ---------------- */
export function VarianceAnalysisPanel({ unit }: ChartProps) {
  const { isMobile } = useViewportCapabilities();
  const [selectedCategory, setSelectedCategory] = useState(varianceByCategory[0].category);
  const activeRow =
    varianceByCategory.find((row) => row.category === selectedCategory) ??
    varianceByCategory[0];

  const netExpenseVariance = varianceByCategory.reduce(
    (sum, item) => sum + item.varianceAmount,
    0
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="h-[270px] w-full sm:h-[320px] lg:col-span-7">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={varianceByCategory}
              layout="vertical"
              margin={{ top: 6, right: 14, left: 4, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" horizontal={false} />
              <XAxis type="number" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => formatAxisTick(Number(v), unit)} />
              <YAxis
                type="category"
                dataKey="category"
                width={isMobile ? 98 : 136}
                stroke="#cbd5e1"
                fontSize={isMobile ? 10 : 11}
                tickFormatter={(val: string) =>
                  isMobile && val.length > 14 ? `${val.slice(0, 13)}…` : val
                }
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<SampleChartTooltip unit={unit} />} cursor={{ fill: 'rgba(59,130,246,0.08)' }} />
              <ReferenceLine x={0} stroke="#475569" />
              <Bar dataKey="varianceAmount" name="Budget Variance" radius={[4, 4, 4, 4]}>
                {varianceByCategory.map((entry) => (
                  <Cell
                    key={entry.category}
                    fill={entry.favorable ? '#10b981' : '#fb7185'}
                    fillOpacity={entry.category === selectedCategory ? 1 : 0.72}
                    cursor="pointer"
                    onClick={() => setSelectedCategory(entry.category)}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Variance Table & Insight Drawer */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div className="space-y-2">
            {varianceByCategory.map((item) => {
              const selected = item.category === selectedCategory;
              return (
                <button
                  key={item.category}
                  type="button"
                  onClick={() => setSelectedCategory(item.category)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                    selected
                      ? 'border-cyan-400/60 bg-blue-950/40 text-white'
                      : 'border-slate-800/80 bg-slate-900/45 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span className="font-medium">{item.category}</span>
                  <span
                    className={`font-mono-tabular font-semibold ${
                      item.favorable ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {formatSampleCurrency(item.varianceAmount, unit, { signed: true })} (
                    {formatSignedPercent(item.variancePct)})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-blue-500/30 bg-blue-950/25 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tabular text-[10px] tracking-[0.16em] text-cyan-300 uppercase">
                Selected Driver Diagnostic
              </span>
              <span className="font-mono-tabular text-xs text-slate-300">
                Net Cost Variance:{' '}
                <strong className={netExpenseVariance >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                  {formatSampleCurrency(netExpenseVariance, unit, { signed: true })}
                </strong>
              </span>
            </div>
            <p className="mt-2 text-sm font-semibold text-white">{activeRow.category}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">{activeRow.driverNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- DASHBOARD 04: KPI ANALYTICS ---------------- */
export function KpiAnalyticsPanel({ unit }: ChartProps) {
  const latest = kpiAnalyticsQuarterly[3]; // Q4 Y1 realized sample quarter
  const profitMarginPct = ((latest.profit / latest.revenue) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4">
          <p className="font-mono-tabular text-[10px] tracking-[0.14em] text-slate-400 uppercase">
            Sample Q4 Revenue
          </p>
          <p className="font-mono-tabular mt-1.5 text-lg font-bold text-white">
            {formatSampleCurrency(latest.revenue, unit, { compact: true })}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4">
          <p className="font-mono-tabular text-[10px] tracking-[0.14em] text-slate-400 uppercase">
            Sample Q4 Expenses
          </p>
          <p className="font-mono-tabular mt-1.5 text-lg font-bold text-slate-200">
            {formatSampleCurrency(latest.expenses, unit, { compact: true })}
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4">
          <p className="font-mono-tabular text-[10px] tracking-[0.14em] text-emerald-300 uppercase">
            Sample Q4 Profit
          </p>
          <p className="font-mono-tabular mt-1.5 text-lg font-bold text-emerald-300">
            {formatSampleCurrency(latest.profit, unit, { compact: true })}
          </p>
        </div>
        <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-4">
          <p className="font-mono-tabular text-[10px] tracking-[0.14em] text-cyan-300 uppercase">
            Budget Utilization
          </p>
          <p className="font-mono-tabular mt-1.5 text-lg font-bold text-white">
            {latest.budgetUtilizationPct}%
          </p>
        </div>
        <div className="col-span-2 rounded-2xl border border-blue-500/30 bg-blue-950/25 p-4 lg:col-span-1">
          <p className="font-mono-tabular text-[10px] tracking-[0.14em] text-blue-300 uppercase">
            Margin · Growth
          </p>
          <p className="font-mono-tabular mt-1.5 text-lg font-bold text-white">
            {profitMarginPct}% <span className="text-xs text-cyan-300">/ +{latest.yoyGrowthPct}%</span>
          </p>
        </div>
      </div>

      <div className="h-[270px] w-full sm:h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={kpiAnalyticsQuarterly} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
            <XAxis dataKey="quarter" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis yAxisId="left" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => formatAxisTick(Number(v), unit)} width={58} />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#22d3ee"
              fontSize={11}
              domain={[0, 110]}
              tickFormatter={(v) => `${v}%`}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              content={
                <SampleChartTooltip
                  unit={unit}
                  percentKeys={['budgetUtilizationPct', 'yoyGrowthPct']}
                />
              }
            />
            <Bar yAxisId="left" dataKey="revenue" name="Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar yAxisId="left" dataKey="expenses" name="Expenses" fill="#475569" radius={[4, 4, 0, 0]} />
            <Bar yAxisId="left" dataKey="profit" name="Profit" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="budgetUtilizationPct"
              name="Budget Utilization (%)"
              stroke="#22d3ee"
              strokeWidth={2.5}
              dot={{ r: 4, fill: '#22d3ee' }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="yoyGrowthPct"
              name="Growth Trend (%)"
              stroke="#f8fafc"
              strokeDasharray="4 4"
              strokeWidth={2}
              dot={{ r: 3, fill: '#f8fafc' }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

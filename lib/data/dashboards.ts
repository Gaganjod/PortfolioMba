import type {
  BudgetActualPoint,
  ForecastPoint,
  KpiTrendPoint,
  VarianceCategoryPoint,
} from '@/lib/types/portfolio';

export const SAMPLE_DATA_DISCLAIMER =
  'Illustrative Sample Data · Analytical Demonstration Only (Not Actual Employer or Client Financials)';

export const budgetVsActualMonthly: BudgetActualPoint[] = [
  { period: 'Jan', budgetRevenue: 410, actualRevenue: 428, budgetExpenses: 295, actualExpenses: 289, netBudget: 115, netActual: 139 },
  { period: 'Feb', budgetRevenue: 430, actualRevenue: 418, budgetExpenses: 302, actualExpenses: 310, netBudget: 128, netActual: 108 },
  { period: 'Mar', budgetRevenue: 465, actualRevenue: 492, budgetExpenses: 318, actualExpenses: 312, netBudget: 147, netActual: 180 },
  { period: 'Apr', budgetRevenue: 480, actualRevenue: 504, budgetExpenses: 325, actualExpenses: 321, netBudget: 155, netActual: 183 },
  { period: 'May', budgetRevenue: 505, actualRevenue: 531, budgetExpenses: 334, actualExpenses: 342, netBudget: 171, netActual: 189 },
  { period: 'Jun', budgetRevenue: 540, actualRevenue: 558, budgetExpenses: 348, actualExpenses: 339, netBudget: 192, netActual: 219 },
  { period: 'Jul', budgetRevenue: 525, actualRevenue: 512, budgetExpenses: 342, actualExpenses: 356, netBudget: 183, netActual: 156 },
  { period: 'Aug', budgetRevenue: 550, actualRevenue: 579, budgetExpenses: 355, actualExpenses: 349, netBudget: 195, netActual: 230 },
  { period: 'Sep', budgetRevenue: 580, actualRevenue: 612, budgetExpenses: 368, actualExpenses: 361, netBudget: 212, netActual: 251 },
  { period: 'Oct', budgetRevenue: 610, actualRevenue: 644, budgetExpenses: 382, actualExpenses: 374, netBudget: 228, netActual: 270 },
  { period: 'Nov', budgetRevenue: 635, actualRevenue: 658, budgetExpenses: 396, actualExpenses: 405, netBudget: 239, netActual: 253 },
  { period: 'Dec', budgetRevenue: 670, actualRevenue: 706, budgetExpenses: 412, actualExpenses: 398, netBudget: 258, netActual: 308 },
];

export const financialForecastSeries: ForecastPoint[] = [
  { period: 'M1', type: 'Historical', historicalRevenue: 390, projectedRevenueBase: null, projectedRevenueUpside: null, projectedRevenueConservative: null, historicalExpenses: 282, projectedExpensesBase: null },
  { period: 'M2', type: 'Historical', historicalRevenue: 408, projectedRevenueBase: null, projectedRevenueUpside: null, projectedRevenueConservative: null, historicalExpenses: 291, projectedExpensesBase: null },
  { period: 'M3', type: 'Historical', historicalRevenue: 432, projectedRevenueBase: null, projectedRevenueUpside: null, projectedRevenueConservative: null, historicalExpenses: 298, projectedExpensesBase: null },
  { period: 'M4', type: 'Historical', historicalRevenue: 446, projectedRevenueBase: null, projectedRevenueUpside: null, projectedRevenueConservative: null, historicalExpenses: 308, projectedExpensesBase: null },
  { period: 'M5', type: 'Historical', historicalRevenue: 472, projectedRevenueBase: null, projectedRevenueUpside: null, projectedRevenueConservative: null, historicalExpenses: 319, projectedExpensesBase: null },
  { period: 'M6', type: 'Historical', historicalRevenue: 495, projectedRevenueBase: null, projectedRevenueUpside: null, projectedRevenueConservative: null, historicalExpenses: 328, projectedExpensesBase: null },
  { period: 'M7', type: 'Historical', historicalRevenue: 518, projectedRevenueBase: null, projectedRevenueUpside: null, projectedRevenueConservative: null, historicalExpenses: 336, projectedExpensesBase: null },
  { period: 'M8', type: 'Historical', historicalRevenue: 544, projectedRevenueBase: null, projectedRevenueUpside: null, projectedRevenueConservative: null, historicalExpenses: 346, projectedExpensesBase: null },
  { period: 'M9', type: 'Historical', historicalRevenue: 562, projectedRevenueBase: 562, projectedRevenueUpside: 562, projectedRevenueConservative: 562, historicalExpenses: 355, projectedExpensesBase: 355 },
  { period: 'M10', type: 'Projected', historicalRevenue: null, projectedRevenueBase: 586, projectedRevenueUpside: 604, projectedRevenueConservative: 569, historicalExpenses: null, projectedExpensesBase: 364 },
  { period: 'M11', type: 'Projected', historicalRevenue: null, projectedRevenueBase: 612, projectedRevenueUpside: 642, projectedRevenueConservative: 580, historicalExpenses: null, projectedExpensesBase: 374 },
  { period: 'M12', type: 'Projected', historicalRevenue: null, projectedRevenueBase: 641, projectedRevenueUpside: 685, projectedRevenueConservative: 593, historicalExpenses: null, projectedExpensesBase: 384 },
  { period: 'M13', type: 'Projected', historicalRevenue: null, projectedRevenueBase: 668, projectedRevenueUpside: 726, projectedRevenueConservative: 605, historicalExpenses: null, projectedExpensesBase: 393 },
  { period: 'M14', type: 'Projected', historicalRevenue: null, projectedRevenueBase: 697, projectedRevenueUpside: 771, projectedRevenueConservative: 618, historicalExpenses: null, projectedExpensesBase: 403 },
  { period: 'M15', type: 'Projected', historicalRevenue: null, projectedRevenueBase: 728, projectedRevenueUpside: 818, projectedRevenueConservative: 632, historicalExpenses: null, projectedExpensesBase: 412 },
  { period: 'M16', type: 'Projected', historicalRevenue: null, projectedRevenueBase: 760, projectedRevenueUpside: 868, projectedRevenueConservative: 646, historicalExpenses: null, projectedExpensesBase: 422 },
  { period: 'M17', type: 'Projected', historicalRevenue: null, projectedRevenueBase: 794, projectedRevenueUpside: 920, projectedRevenueConservative: 661, historicalExpenses: null, projectedExpensesBase: 433 },
  { period: 'M18', type: 'Projected', historicalRevenue: null, projectedRevenueBase: 830, projectedRevenueUpside: 976, projectedRevenueConservative: 676, historicalExpenses: null, projectedExpensesBase: 444 },
];

export const varianceByCategory: VarianceCategoryPoint[] = [
  {
    category: 'Operations & Supply',
    budget: 1180,
    actual: 1124,
    varianceAmount: 56,
    variancePct: 4.7,
    favorable: true,
    driverNote: 'Unit cost discipline and batch scheduling reduced fulfillment spend below budget.',
  },
  {
    category: 'Compensation & Ops Team',
    budget: 1420,
    actual: 1456,
    varianceAmount: -36,
    variancePct: -2.5,
    favorable: false,
    driverNote: 'Temporary specialist onboarding shifted labor run-rate modestly above baseline.',
  },
  {
    category: 'Marketing & Acquisition',
    budget: 640,
    actual: 688,
    varianceAmount: -48,
    variancePct: -7.5,
    favorable: false,
    driverNote: 'Expanded campaign testing accelerated spend ahead of seasonal revenue capture.',
  },
  {
    category: 'Technology & Systems',
    budget: 380,
    actual: 352,
    varianceAmount: 28,
    variancePct: 7.4,
    favorable: true,
    driverNote: 'License consolidation and cloud tier optimization lowered recurring software cost.',
  },
  {
    category: 'Packaging & Materials',
    budget: 410,
    actual: 389,
    varianceAmount: 21,
    variancePct: 5.1,
    favorable: true,
    driverNote: 'Standardized dimensioning improved vendor pricing efficiency.',
  },
  {
    category: 'General & Admin',
    budget: 340,
    actual: 347,
    varianceAmount: -7,
    variancePct: -2.1,
    favorable: false,
    driverNote: 'Minor compliance and advisory timing differences relative to quarterly accrual.',
  },
];

export const kpiAnalyticsQuarterly: KpiTrendPoint[] = [
  { quarter: 'Q1 Y1', revenue: 1338, expenses: 911, profit: 427, budgetUtilizationPct: 97.6, yoyGrowthPct: 11.4 },
  { quarter: 'Q2 Y1', revenue: 1593, expenses: 1002, profit: 591, budgetUtilizationPct: 99.1, yoyGrowthPct: 14.2 },
  { quarter: 'Q3 Y1', revenue: 1703, expenses: 1066, profit: 637, budgetUtilizationPct: 100.1, yoyGrowthPct: 15.8 },
  { quarter: 'Q4 Y1', revenue: 2008, expenses: 1177, profit: 831, budgetUtilizationPct: 98.9, yoyGrowthPct: 18.6 },
  { quarter: 'Q1 Y2 (Est.)', revenue: 2145, expenses: 1236, profit: 909, budgetUtilizationPct: 96.4, yoyGrowthPct: 20.1 },
  { quarter: 'Q2 Y2 (Est.)', revenue: 2348, expenses: 1298, profit: 1050, budgetUtilizationPct: 95.8, yoyGrowthPct: 21.4 },
];

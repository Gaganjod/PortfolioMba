export interface SiteConfig {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  brandBadge: string;
  conceptTitle: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  linkedinUrl: string;
  resumePdfPath: string;
  resumeFileName: string;
  availability: {
    /** Set to true only when actively seeking/available for a specific status */
    isActiveJobSearchConfigured: boolean;
    statusLabel: string;
    configuredLabel: string;
  };
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  context?: string;
  position: string;
  department?: string;
  duration: string;
  location?: string;
  focusAreas: string[];
  responsibilities: string[];
  leadIn?: string;
}

export interface EducationItem {
  id: string;
  index: string;
  institution: string;
  degree: string;
  duration: string;
  metricLabel?: string;
  metricValue?: string;
  status: 'Ongoing' | 'Completed';
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  tools: string[];
  description: string;
  analyticalOutcome: string;
  accentColor: string;
  /** Normalized 3D/constellation coordinates for interactive node layout */
  coords: { x: number; y: number };
}

export interface CertificationItem {
  id: string;
  issuer: string;
  issuerShort: string;
  title: string;
  credentialAcronym: string;
  duration: string;
  overallScoreLabel: string;
  overallScoreValue: string;
  capabilities: string[];
}

export interface BudgetActualPoint {
  period: string;
  budgetRevenue: number;
  actualRevenue: number;
  budgetExpenses: number;
  actualExpenses: number;
  netBudget: number;
  netActual: number;
}

export interface ForecastPoint {
  period: string;
  type: 'Historical' | 'Projected';
  historicalRevenue: number | null;
  projectedRevenueBase: number | null;
  projectedRevenueUpside: number | null;
  projectedRevenueConservative: number | null;
  historicalExpenses: number | null;
  projectedExpensesBase: number | null;
}

export interface VarianceCategoryPoint {
  category: string;
  budget: number;
  actual: number;
  varianceAmount: number;
  variancePct: number;
  /** Favorable means revenue above budget OR expense below budget */
  favorable: boolean;
  driverNote: string;
}

export interface KpiTrendPoint {
  quarter: string;
  revenue: number;
  expenses: number;
  profit: number;
  budgetUtilizationPct: number;
  yoyGrowthPct: number;
}

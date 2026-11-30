import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  NavItem,
  SiteConfig,
  SkillCategory,
} from '@/lib/types/portfolio';

/**
 * Source of truth: Dinkar Samyal's uploaded resume.
 * Keep all factual biographical, academic, and professional details strictly aligned.
 */
export const siteConfig: SiteConfig = {
  name: 'Dinkar Samyal',
  firstName: 'DINKAR',
  lastName: 'SAMYAL',
  title: 'FINANCE ANALYST',
  brandBadge: 'FINANCE ANALYST | FP&A',
  conceptTitle: 'THE FINANCIAL UNIVERSE',
  location: 'New Delhi, India',
  email: 'dinkarsamyal@gmail.com',
  phone: '+91 8750456627',
  phoneHref: 'tel:+918750456627',
  linkedinUrl: 'https://www.linkedin.com/in/dinkar-samyal-772237221',
  resumePdfPath: '/resume/Dinkar-Samyal-Resume.pdf',
  resumeFileName: 'Dinkar-Samyal-Resume.pdf',
  availability: {
    // Do not claim active job availability unless explicitly configured to true
    isActiveJobSearchConfigured: false,
    statusLabel: 'FP&A & Financial Analysis · New Delhi, India',
    configuredLabel: 'Available for Finance Analyst & FP&A Opportunities',
  },
};

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'insights', label: 'Financial Insights', href: '#insights' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const heroCopy = {
  eyebrow: 'THE FINANCIAL UNIVERSE · FP&A PORTFOLIO',
  supportingHeadline:
    'Transforming financial data into meaningful insights, strategic decisions and business growth.',
  supportingDescription:
    'Finance professional with a background in business administration and specialized training in Financial Planning & Analysis.',
  ctas: {
    primary: 'Explore My Work',
    secondary: 'Download Resume',
    tertiary: "Let's Connect",
  },
};

export const aboutCopy = {
  eyebrow: '01 · PROFILE',
  heading: 'Beyond the Numbers.',
  paragraphs: [
    "I'm Dinkar Samyal, a finance professional with a background in Business Administration and specialized training in Financial Planning & Analysis.",
    'I am interested in financial modeling, budgeting, forecasting, business performance evaluation and transforming financial data into actionable insights.',
    'My experience across business operations, product development and research has helped me develop a broader understanding of business execution and analytical decision-making.',
  ],
  highlights: [
    {
      title: 'Financial Planning & Analysis',
      code: 'FP&A',
      detail: 'Structured planning cycles connecting operating drivers to strategic capital priorities.',
    },
    {
      title: 'Financial Modeling',
      code: '3-STM',
      detail: 'Integrated dynamic Excel architectures spanning income, balance sheet, and cash flows.',
    },
    {
      title: 'Budgeting & Forecasting',
      code: 'B&F',
      detail: 'Forward-looking projections and resource plans calibrated for shifting operating conditions.',
    },
    {
      title: 'Data Analysis',
      code: 'DATA',
      detail: 'Structured aggregation, pivot diagnostics, and clean formatting for rapid auditability.',
    },
    {
      title: 'Business Performance Evaluation',
      code: 'PERF',
      detail: 'Actual-versus-budget variance reviews isolating underlying volume, mix, and cost signals.',
    },
    {
      title: 'Dashboard Development',
      code: 'KPI',
      detail: 'Decision-ready Power BI and interactive visual reporting built for executive clarity.',
    },
  ],
};

export const experiences: ExperienceItem[] = [
  {
    id: 'healthyfurever',
    index: '01',
    company: 'Healthyfurever',
    position: 'Chief of Staff',
    duration: 'January 2025 – December 2025',
    focusAreas: [
      'Legal & Entity Setup',
      'Product Development',
      'Branding & Design',
      'Packaging Strategy',
      'Operations & Execution',
    ],
    responsibilities: [
      'Coordinated with the CA for company registration and legal setup.',
      'Product Development: Built and refined the product from scratch.',
      'Branding & Design: Created the company logo and contributed to brand identity.',
      'Packaging Strategy: Researched and finalized packaging types, sizes and samples.',
      'Operations & Execution: Managed multiple early-stage business activities end-to-end.',
    ],
  },
  {
    id: 'iocl',
    index: '02',
    company: 'Indian Oil Corporation Limited, Noida',
    context: 'Internship',
    position: 'Research Intern',
    department: 'Learning & Development Department',
    duration: 'June 2022 – July 2022',
    location: 'Noida',
    focusAreas: ['E-Learning Data Analysis', 'Training Effectiveness Evaluation', 'Structured Research'],
    leadIn: 'Drafted two comprehensive projects on:',
    responsibilities: [
      'Data collection and analysis on E-learning modules.',
      'Evaluation of Training Effectiveness.',
    ],
  },
];

export const educationList: EducationItem[] = [
  {
    id: 'lpu-mba',
    index: '01',
    institution: 'Lovely Professional University',
    degree: 'Master of Business Administration (MBA)',
    duration: '2026 - Ongoing',
    status: 'Ongoing',
  },
  {
    id: 'ggsipu-bba',
    index: '02',
    institution: 'Guru Gobind Singh Indraprastha University',
    degree: 'Bachelor of Business Administration',
    duration: '2020 - 2023',
    metricLabel: 'Overall CGPA',
    metricValue: '9.06',
    status: 'Completed',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'advanced-excel',
    code: 'XLS-01',
    title: 'ADVANCED EXCEL',
    subtitle: 'Dynamic Formula Logic & Lookup Architecture',
    tools: ['IF', 'XLOOKUP', 'INDEX-MATCH'],
    description:
      'Constructing resilient, auditable spreadsheet logic with conditional branching and multi-table dynamic lookups.',
    analyticalOutcome: 'Eliminates manual reconciliation errors across multi-tab workbooks.',
    accentColor: '#3B82F6',
    coords: { x: 18, y: 28 },
  },
  {
    id: 'data-analysis',
    code: 'DAT-02',
    title: 'DATA ANALYSIS',
    subtitle: 'Structured Dataset Exploration & Synthesis',
    tools: ['Pivot Tables', 'Filtering', 'Formatting'],
    description:
      'Transforming raw operational and financial tables into clean, sliceable summaries for decision review.',
    analyticalOutcome: 'Accelerates slice-and-dice interrogation across periods and cost centers.',
    accentColor: '#22D3EE',
    coords: { x: 50, y: 18 },
  },
  {
    id: 'financial-modeling',
    code: 'MOD-03',
    title: 'FINANCIAL MODELING',
    subtitle: 'Integrated Operating & Statement Systems',
    tools: ['Budgeting', 'Forecasting', 'Three-Statement Models'],
    description:
      'Linking revenue assumptions, cost schedules, working capital, and cash flow mechanics in cohesive models.',
    analyticalOutcome: 'Connects strategic operating plans directly to projected financial statements.',
    accentColor: '#60A5FA',
    coords: { x: 82, y: 28 },
  },
  {
    id: 'scenario-analysis',
    code: 'SCN-04',
    title: 'SCENARIO ANALYSIS',
    subtitle: 'Multi-Case Stress Testing & Sensitivity',
    tools: ['What-if Analysis', 'Sensitivity Analysis'],
    description:
      'Quantifying downside risks and upside levers across key pricing, volume, and cost variables.',
    analyticalOutcome: 'Equips leadership with bounded outcome ranges before capital commitments.',
    accentColor: '#38BDF8',
    coords: { x: 24, y: 72 },
  },
  {
    id: 'variance-analysis',
    code: 'VAR-05',
    title: 'VARIANCE ANALYSIS',
    subtitle: 'Performance Tracking & Budget Accountability',
    tools: ['Actual vs Budget Comparison', 'Performance Tracking'],
    description:
      'Comparing realized financial performance against baseline plans to isolate favorable and unfavorable drivers.',
    analyticalOutcome: 'Turns variance reports into clear corrective priorities.',
    accentColor: '#818CF8',
    coords: { x: 52, y: 80 },
  },
  {
    id: 'dashboards',
    code: 'VIS-06',
    title: 'DASHBOARDS',
    subtitle: 'Executive KPI Reporting & Storytelling',
    tools: ['KPI Tracking', 'Data Visualization', 'Reporting'],
    description:
      'Designing interactive Power BI and visual reporting views that clarify performance trends at a glance.',
    analyticalOutcome: 'Bridges analytical depth with fast executive comprehension.',
    accentColor: '#22D3EE',
    coords: { x: 80, y: 72 },
  },
];

export const primaryCertification: CertificationItem = {
  id: 'cfi-fpap',
  issuer: 'Corporate Finance Institute',
  issuerShort: 'CFI',
  title: 'Financial Planning and Analysis Professional (FPAP)',
  credentialAcronym: 'FPAP',
  duration: 'December 2025 – April 2026',
  overallScoreLabel: 'Overall Percentage',
  overallScoreValue: '88%',
  capabilities: [
    'Built financial models, budgets and forecasts using advanced Excel.',
    'Performed variance analysis and business performance evaluation.',
    'Created dashboards and reports using Power BI and data visualization tools.',
    'Applied data analysis and financial storytelling for decision-making support.',
  ],
};

export const contactCopy = {
  eyebrow: '07 · CONNECT',
  headline: "Let's Turn Insights Into Impact.",
  supportingText:
    "Interested in connecting, discussing financial analysis or exploring opportunities to create meaningful business impact? Let's connect.",
};

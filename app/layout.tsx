import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';
import { siteConfig } from '@/lib/data/portfolio';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dinkarsamyal.vercel.app';

export const viewport: Viewport = {
  themeColor: '#040711',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} | ${siteConfig.brandBadge}`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    'Interactive portfolio of Dinkar Samyal — Finance Analyst specializing in Financial Planning & Analysis (FP&A), financial modeling, budgeting, forecasting, variance analysis, and KPI dashboards.',
  keywords: [
    'Dinkar Samyal',
    'Finance Analyst',
    'FP&A',
    'Financial Planning and Analysis',
    'Financial Modeling',
    'Budgeting and Forecasting',
    'Variance Analysis',
    'Corporate Finance Institute FPAP',
    'New Delhi Finance Portfolio',
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.linkedinUrl }],
  creator: siteConfig.name,
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: `${siteConfig.name} · ${siteConfig.conceptTitle}`,
    title: `${siteConfig.name} | ${siteConfig.brandBadge}`,
    description:
      'Transforming financial data into meaningful insights, strategic decisions and business growth.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | ${siteConfig.brandBadge}`,
    description:
      'Finance professional with a background in business administration and specialized training in Financial Planning & Analysis.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#040711] text-slate-50 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}

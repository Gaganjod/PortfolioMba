import { ImageResponse } from 'next/og';

export const alt = 'Dinkar Samyal — Finance Analyst | FP&A Portfolio';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #040711 0%, #09132b 58%, #07152e 100%)',
          color: '#f8fafc',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 20px',
              borderRadius: '999px',
              border: '1px solid rgba(59, 130, 246, 0.4)',
              background: 'rgba(15, 23, 42, 0.7)',
              fontSize: 18,
              letterSpacing: '0.18em',
              color: '#22d3ee',
            }}
          >
            THE FINANCIAL UNIVERSE
          </div>
          <div style={{ fontSize: 18, color: '#94a3b8' }}>New Delhi, India</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1 }}>
            DINKAR SAMYAL
          </div>
          <div style={{ fontSize: 32, fontWeight: 600, letterSpacing: '0.2em', color: '#60a5fa' }}>
            FINANCE ANALYST | FP&A
          </div>
          <div style={{ fontSize: 24, color: '#cbd5e1', maxWidth: '880px', lineHeight: 1.4 }}>
            Transforming financial data into meaningful insights, strategic decisions and business growth.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(148, 163, 184, 0.2)',
            paddingTop: '24px',
            fontSize: 20,
            color: '#94a3b8',
          }}
        >
          <span>Financial Modeling · Budgeting · Forecasting · Variance &amp; KPI Dashboards</span>
          <span style={{ color: '#22d3ee' }}>CFI FPAP Certified (88%)</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

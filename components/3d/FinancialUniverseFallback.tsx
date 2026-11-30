'use client';

interface FallbackProps {
  className?: string;
  isStatic?: boolean;
}

export function FinancialUniverseFallback({ className = '', isStatic = false }: FallbackProps) {
  return (
    <div
      className={`pointer-events-none relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Ambient Deep Midnight Glow */}
      <div className="absolute right-[6%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.28)_0%,rgba(34,211,238,0.08)_45%,transparent_72%)] blur-2xl md:h-[560px] md:w-[560px]" />

      {/* Precision SVG Orbital Financial Sphere */}
      <svg
        viewBox="0 0 600 600"
        className={`relative h-[380px] w-[380px] opacity-85 md:ml-auto md:mr-[6%] md:h-[520px] md:w-[520px] ${
          isStatic ? '' : 'animate-pulse-slow'
        }`}
        fill="none"
      >
        <defs>
          <radialGradient id="sphereCore" cx="42%" cy="38%" r="58%">
            <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#09132b" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#040711" stopOpacity="0.98" />
          </radialGradient>
          <linearGradient id="ringBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Outer concentric orbital rings */}
        <circle cx="300" cy="300" r="245" stroke="url(#ringBlue)" strokeWidth="1" strokeDasharray="4 8" />
        <ellipse
          cx="300"
          cy="300"
          rx="230"
          ry="82"
          transform="rotate(-22 300 300)"
          stroke="#3b82f6"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="210"
          ry="74"
          transform="rotate(28 300 300)"
          stroke="#22d3ee"
          strokeOpacity="0.38"
          strokeWidth="1"
        />

        {/* Core Sphere */}
        <circle cx="300" cy="300" r="128" fill="url(#sphereCore)" stroke="#3b82f6" strokeOpacity="0.4" strokeWidth="1.2" />

        {/* Wireframe Meridians */}
        <ellipse cx="300" cy="300" rx="64" ry="128" stroke="#60a5fa" strokeOpacity="0.22" strokeWidth="0.9" />
        <ellipse cx="300" cy="300" rx="128" ry="44" stroke="#60a5fa" strokeOpacity="0.22" strokeWidth="0.9" />
        <line x1="172" y1="300" x2="428" y2="300" stroke="#22d3ee" strokeOpacity="0.2" strokeWidth="0.8" />
        <line x1="300" y1="172" x2="300" y2="428" stroke="#22d3ee" strokeOpacity="0.2" strokeWidth="0.8" />

        {/* Financial Chart Bars along Lower Arc */}
        {[
          { x: 185, h: 28 },
          { x: 205, h: 42 },
          { x: 225, h: 36 },
          { x: 245, h: 58 },
          { x: 265, h: 48 },
          { x: 285, h: 72 },
          { x: 305, h: 64 },
          { x: 325, h: 84 },
          { x: 345, h: 68 },
          { x: 365, h: 92 },
          { x: 385, h: 76 },
          { x: 405, h: 102 },
        ].map((bar, idx) => (
          <rect
            key={bar.x}
            x={bar.x}
            y={465 - bar.h}
            width="6"
            height={bar.h}
            rx="3"
            fill={idx % 3 === 0 ? '#22d3ee' : '#3b82f6'}
            fillOpacity={0.35 + (idx / 12) * 0.45}
          />
        ))}

        {/* Glowing Nodes */}
        <circle cx="485" cy="218" r="5" fill="#22d3ee" />
        <circle cx="118" cy="378" r="4" fill="#60a5fa" />
        <circle cx="432" cy="402" r="4.5" fill="#3b82f6" />
        <circle cx="170" cy="196" r="3.5" fill="#22d3ee" />
      </svg>
    </div>
  );
}

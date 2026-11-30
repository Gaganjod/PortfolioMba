'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { FinancialUniverseScene } from '@/components/3d/FinancialUniverseScene';
import { FinancialUniverseFallback } from '@/components/3d/FinancialUniverseFallback';
import { useViewportCapabilities } from '@/lib/hooks/useViewportCapabilities';

export function FinancialUniverseCanvas() {
  const { isMobile, prefersReducedMotion, supportsWebGL, ready } = useViewportCapabilities();
  const [contextLost, setContextLost] = useState(false);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const updateScroll = () => {
      const heroHeight = Math.max(window.innerHeight, 600);
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / heroHeight));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  if (!ready) {
    return (
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(37,99,235,0.22)_0%,rgba(4,7,17,0)_62%)]"
        aria-hidden="true"
      />
    );
  }

  if (!supportsWebGL || prefersReducedMotion || contextLost) {
    return (
      <div className="pointer-events-none absolute inset-0">
        <FinancialUniverseFallback isStatic={prefersReducedMotion} />
      </div>
    );
  }

  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{ touchAction: 'pan-y' }}
      aria-hidden="true"
    >
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{
          position: [0, 0.22, isMobile ? 8.6 : 6.45],
          fov: 42,
          near: 0.1,
          far: 60,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            'webglcontextlost',
            (e) => {
              e.preventDefault();
              setContextLost(true);
            },
            false
          );
        }}
      >
        <FinancialUniverseScene
          isMobile={isMobile}
          scrollProgressRef={scrollProgressRef}
        />
      </Canvas>
    </div>
  );
}

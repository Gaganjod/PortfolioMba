'use client';

import { useEffect, useState } from 'react';

export interface ViewportCapabilities {
  isMobile: boolean;
  prefersReducedMotion: boolean;
  supportsWebGL: boolean;
  ready: boolean;
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function useViewportCapabilities(): ViewportCapabilities {
  const [capabilities, setCapabilities] = useState<ViewportCapabilities>({
    isMobile: false,
    prefersReducedMotion: false,
    supportsWebGL: true,
    ready: false,
  });

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const webgl = detectWebGLSupport();

    const update = () => {
      setCapabilities({
        isMobile: mobileQuery.matches,
        prefersReducedMotion: motionQuery.matches,
        supportsWebGL: webgl,
        ready: true,
      });
    };

    update();
    mobileQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);
    return () => {
      mobileQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  return capabilities;
}

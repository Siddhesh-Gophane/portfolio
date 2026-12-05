import React, { Component, Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { CameraRig } from './CameraRig';
import { HolographicCore } from './HolographicCore';
import { ParticleField } from './ParticleField';

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05070A]">
          <div className="absolute -right-24 top-12 h-[420px] w-[420px] rounded-full bg-[#38BDF8]/15 blur-[130px]" />
          <div className="absolute -left-24 bottom-12 h-[380px] w-[380px] rounded-full bg-[#EF4444]/15 blur-[130px]" />
        </div>
      );
    }
    return this.props.children;
  }
}

export const SceneCanvas: React.FC = () => {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(motionQuery.matches);

    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    window.addEventListener('resize', checkViewport, { passive: true });
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      window.removeEventListener('resize', checkViewport);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05070A]">
      {/* Subtle atmospheric cyber grid and vignette */}
      <div className="cyber-grid-bg absolute inset-0 opacity-70" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 72% 28%, rgba(56, 189, 248, 0.11), transparent 65%), radial-gradient(ellipse 55% 50% at 18% 78%, rgba(239, 68, 68, 0.09), transparent 65%)',
        }}
      />

      {!prefersReducedMotion && (
        <WebGLErrorBoundary>
          <Canvas
            dpr={isMobile ? [1, 1.5] : [1, 2]}
            camera={{ position: [0, 0.15, isMobile ? 8.8 : 6.9], fov: 45, near: 0.1, far: 60 }}
            gl={{
              antialias: !isMobile,
              alpha: true,
              powerPreference: 'high-performance',
            }}
            className="h-full w-full"
          >
            <fog attach="fog" args={['#05070A', 9, 24]} />
            <Suspense fallback={null}>
              <CameraRig isMobile={isMobile} />
              <HolographicCore isMobile={isMobile} />
              <ParticleField isMobile={isMobile} />
              {!isMobile && (
                <EffectComposer multisampling={0}>
                  <Bloom
                    intensity={0.72}
                    luminanceThreshold={0.58}
                    luminanceSmoothing={0.35}
                    mipmapBlur
                  />
                </EffectComposer>
              )}
            </Suspense>
          </Canvas>
        </WebGLErrorBoundary>
      )}

      {/* Subtle readability gradient overlay on the left side for Hero legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,7,10,0.2) 0%, rgba(5,7,10,0.42) 55%, rgba(5,7,10,0.82) 100%)',
        }}
      />
    </div>
  );
};

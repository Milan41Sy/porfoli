import React, { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { CanvasGuard } from './CanvasGuard';
import { useInView } from '../hooks/useInView';

interface WebGLStageProps {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  dpr?: [number, number];
  fallbackLabel: string;
}

let cachedWebGLSupport: boolean | null = null;

function hasWebGL(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false });
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

/**
 * Shared Three.js / React Three Fiber viewport host.
 * Automatically pauses offscreen render loops via IntersectionObserver,
 * detects WebGL support, and degrades to a styled cybernetic schematic on context loss.
 */
export const WebGLStage: React.FC<WebGLStageProps> = ({
  children,
  cameraPosition = [0, 0, 5],
  fov = 44,
  dpr = [1, 1.6],
  fallbackLabel,
}) => {
  const [containerRef, inView] = useInView('160px');
  const [contextLost, setContextLost] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(hasWebGL());
  }, []);

  if (!supported || contextLost) {
    return (
      <div
        ref={containerRef}
        className="font-mono-tech"
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          background:
            'radial-gradient(circle at 50% 50%, rgba(255, 38, 56, 0.2) 0%, rgba(7, 7, 7, 0.96) 70%)',
          color: '#EAEAEA',
          fontSize: 11,
          letterSpacing: '0.16em',
          textAlign: 'center',
          padding: 16,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            width: 110,
            height: 110,
            border: '1px solid rgba(255, 38, 56, 0.65)',
            transform: 'rotate(45deg)',
            position: 'absolute',
            boxShadow: '0 0 28px rgba(255, 38, 56, 0.2)',
          }}
        />
        <span style={{ position: 'relative', zIndex: 1 }}>{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%' }}>
      <CanvasGuard fallbackLabel={fallbackLabel}>
        <Canvas
          frameloop={inView ? 'always' : 'never'}
          camera={{ position: cameraPosition, fov }}
          dpr={dpr}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            canvas.addEventListener('webglcontextlost', handleLost, { once: true });
          }}
        >
          {children}
        </Canvas>
      </CanvasGuard>
    </div>
  );
};

import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment } from '@react-three/drei';
import { CatRiggedModel } from './CatRiggedModel';
import { CatFallback } from './CatFallback';
import { clinicConfig } from '../../config/clinicConfig';
import { useIsCoarsePointer, useReducedMotion } from '../../hooks/useReducedMotion';

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('webgl2'))
    );
  } catch {
    return false;
  }
}

export function CatCanvas({
  modelUrl = clinicConfig.model3d.glbPath,
  onInspect,
  className = '',
}) {
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const reducedMotion = useReducedMotion();
  const isCoarsePointer = useIsCoarsePointer();

  const [webglSupported] = useState(() => isWebGLAvailable());
  const [modelExists, setModelExists] = useState(null);

  useEffect(() => {
    let cancelled = false;

    // Blob URLs from local PoC file-picker always exist locally
    if (modelUrl.startsWith('blob:')) {
      setModelExists(true);
      return;
    }

    fetch(modelUrl, { method: 'HEAD' })
      .then((res) => {
        if (!cancelled) {
          const contentType = res.headers.get('content-type') || '';
          const isValidGlb = res.ok && !contentType.includes('text/html');
          setModelExists(isValidGlb);
        }
      })
      .catch(() => {
        if (!cancelled) setModelExists(false);
      });

    return () => {
      cancelled = true;
    };
  }, [modelUrl]);

  const handlePointerMove = (e) => {
    if (isCoarsePointer || reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current = { x: nx, y: ny, active: true };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { ...pointerRef.current, active: false };
  };

  if (!webglSupported) {
    return (
      <div className={className}>
        <CatFallback statusLabel="WebGL unavailable — static preview" />
      </div>
    );
  }

  if (modelExists === false) {
    return (
      <div className={className}>
        <CatFallback statusLabel="Awaiting licensed GLB in /public/models/cat.glb" />
      </div>
    );
  }

  if (modelExists === null) {
    return (
      <div className={className}>
        <CatFallback statusLabel="Checking 3D stage..." />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative h-full w-full overflow-hidden rounded-3xl bg-gradient-to-b from-[#F5EFE2] to-[#EFE6D4] ${className}`}
    >
      <CanvasErrorBoundary fallback={<CatFallback statusLabel="3D model fallback active" />}>
        <Suspense fallback={<CatFallback statusLabel="Loading 3D character..." />}>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0.4, 3.6], fov: 36 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <ambientLight intensity={0.85} />
            <directionalLight position={[3, 5, 4]} intensity={1.3} color="#FFF7EC" />
            <directionalLight position={[-3, 2, -2]} intensity={0.45} color="#FFD7B0" />
            <Environment preset="apartment" />

            <CatRiggedModel
              modelUrl={modelUrl}
              pointerRef={pointerRef}
              reducedMotion={reducedMotion}
              disablePointerTracking={isCoarsePointer}
              onInspect={onInspect}
            />

            <ContactShadows
              position={[0, -1.0, 0]}
              opacity={0.28}
              scale={4.5}
              blur={2.2}
              far={2.5}
              color="#71685E"
            />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
}

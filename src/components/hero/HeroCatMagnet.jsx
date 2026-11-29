import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useIsCoarsePointer, useReducedMotion } from '../../hooks/useReducedMotion';

export function HeroCatMagnet() {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const isCoarse = useIsCoarsePointer();
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 170, damping: 20, mass: 0.65 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  const handlePointerMove = (e) => {
    if (reducedMotion || isCoarse || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    rawX.set(nx * 18);
    rawY.set(ny * 12);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex h-[340px] w-full items-center justify-center sm:h-[420px] lg:h-[470px]"
    >
      <motion.img
        src="/images/hero-cat.jpg"
        alt="Adorable orange and white tabby kitten"
        style={{
          ...(reducedMotion ? {} : { x, y }),
          WebkitMaskImage:
            'radial-gradient(ellipse 72% 78% at 50% 52%, #000 54%, transparent 94%)',
          maskImage:
            'radial-gradient(ellipse 72% 78% at 50% 52%, #000 54%, transparent 94%)',
        }}
        animate={
          reducedMotion
            ? undefined
            : { scale: hovered ? 1.05 : 1.02 }
        }
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full select-none object-cover object-center"
        draggable={false}
      />
    </div>
  );
}

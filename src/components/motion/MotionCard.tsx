'use client';

import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cinematicEase } from './constants';

type MotionCardProps = {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
};

export default function MotionCard({
  children,
  className = '',
  disabled = false,
}: MotionCardProps) {
  const reduceMotion = useReducedMotion();
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const finePointer = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches,
    [],
  );
  const interactive = !disabled && !reduceMotion;

  return (
    <motion.div
      className={`motion-card relative overflow-hidden ${className}`}
      onMouseMove={(event) => {
        if (!interactive || !finePointer) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        setRotate({
          x: (y / rect.height - 0.5) * -6,
          y: (x / rect.width - 0.5) * 6,
        });
      }}
      onMouseLeave={() => setRotate({ x: 0, y: 0 })}
      whileHover={interactive ? { y: -8, scale: 1.012 } : undefined}
      whileTap={interactive ? { scale: 0.988 } : undefined}
      animate={{ rotateX: finePointer ? rotate.x : 0, rotateY: finePointer ? rotate.y : 0 }}
      transition={{ duration: 0.28, ease: cinematicEase }}
      style={{ transformPerspective: 900 }}
    >
      <span className="motion-card-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

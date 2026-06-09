'use client';

import React, { useEffect, useMemo } from 'react';
import Lenis from 'lenis';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { cinematicEase } from './constants';

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  const transition = useMemo(
    () => ({
      duration: reduceMotion ? 0 : 0.45,
      ease: cinematicEase,
    }),
    [reduceMotion],
  );

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const lenis = new Lenis({
      duration: finePointer ? 1.08 : 0.72,
      smoothWheel: true,
      touchMultiplier: finePointer ? 1 : 1.2,
      wheelMultiplier: 0.9,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [reduceMotion]);

  return (
    <MotionConfig reducedMotion="user" transition={transition}>
      {children}
    </MotionConfig>
  );
}

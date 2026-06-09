'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

type ParallaxProps = {
  children?: React.ReactNode;
  className?: string;
  offset?: number;
  opacity?: [number, number];
};

export default function Parallax({
  children,
  className = '',
  offset = 80,
  opacity,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-offset, offset]);
  const mappedOpacity = useTransform(scrollYProgress, [0, 1], opacity ?? [1, 1]);

  return (
    <motion.div ref={ref} className={className} style={{ y, opacity: mappedOpacity }}>
      {children}
    </motion.div>
  );
}

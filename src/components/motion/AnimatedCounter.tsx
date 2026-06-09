'use client';

import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

type AnimatedCounterProps = {
  value: string;
  className?: string;
  duration?: number;
};

function parseCounterValue(value: string) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);

  if (!match) {
    return { target: 0, decimals: 0, suffix: value };
  }

  const [, number, suffix] = match;

  return {
    target: Number(number),
    decimals: number.includes('.') ? number.split('.')[1].length : 0,
    suffix,
  };
}

export default function AnimatedCounter({
  value,
  className = '',
  duration = 1.5,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const { target, decimals, suffix } = parseCounterValue(value);
  const [displayValue, setDisplayValue] = useState(() => `0${suffix}`);
  const visibleValue = reduceMotion && isInView ? value : displayValue;

  useEffect(() => {
    if (!isInView || reduceMotion) return;

    const controls = animate(0, target, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => {
        setDisplayValue(`${latest.toFixed(decimals)}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [decimals, duration, isInView, reduceMotion, suffix, target, value]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      {visibleValue}
    </span>
  );
}

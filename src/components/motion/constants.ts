import type { Variants } from 'motion/react';

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none';
export type MotionIntensity = 'subtle' | 'default' | 'bold';

export const cinematicEase = [0.16, 1, 0.3, 1] as const;
export const swiftEase = [0.22, 1, 0.36, 1] as const;

export const motionDurations = {
  fast: 0.22,
  base: 0.8,
  slow: 1.08,
} as const;

export const defaultViewport = {
  once: true,
  amount: 0.22,
  margin: '0px 0px -12% 0px',
} as const;

const distanceByIntensity: Record<MotionIntensity, number> = {
  subtle: 16,
  default: 28,
  bold: 44,
};

export function getOffset(
  direction: RevealDirection,
  intensity: MotionIntensity = 'default',
) {
  const distance = distanceByIntensity[intensity];

  switch (direction) {
    case 'down':
      return { x: 0, y: -distance };
    case 'left':
      return { x: distance, y: 0 };
    case 'right':
      return { x: -distance, y: 0 };
    case 'none':
      return { x: 0, y: 0 };
    case 'up':
    default:
      return { x: 0, y: distance };
  }
}

export function buildRevealVariants(
  direction: RevealDirection = 'up',
  intensity: MotionIntensity = 'default',
): Variants {
  const offset = getOffset(direction, intensity);

  return {
    hidden: {
      opacity: 0,
      filter: intensity === 'bold' ? 'blur(10px)' : 'blur(4px)',
      x: offset.x,
      y: offset.y,
      scale: intensity === 'bold' ? 0.96 : 1,
    },
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration: intensity === 'bold' ? motionDurations.slow : motionDurations.base,
        ease: cinematicEase,
      },
    },
  };
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

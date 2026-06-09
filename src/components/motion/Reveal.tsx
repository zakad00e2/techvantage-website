'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  buildRevealVariants,
  defaultViewport,
  type MotionIntensity,
  type RevealDirection,
} from './constants';

type RevealTag = 'div' | 'section' | 'article' | 'li' | 'span';

type RevealProps = {
  children: React.ReactNode;
  as?: RevealTag;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
  intensity?: MotionIntensity;
};

const motionTags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  li: motion.li,
  span: motion.span,
};

export default function Reveal({
  children,
  as = 'div',
  className = '',
  delay = 0,
  direction = 'up',
  intensity = 'default',
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motionTags[as];
  const variants = buildRevealVariants(direction, intensity);

  if (reduceMotion) {
    return <MotionTag className={className}>{children}</MotionTag>;
  }

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}

'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cinematicEase, defaultViewport } from './constants';

type TextTag = 'h1' | 'h2' | 'h3' | 'p' | 'span';

type TextRevealProps = {
  text: string;
  as?: TextTag;
  className?: string;
  mode?: 'words' | 'lines';
};

const motionTags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
};

export default function TextReveal({
  text,
  as = 'h2',
  className = '',
  mode = 'words',
}: TextRevealProps) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motionTags[as];

  if (reduceMotion) {
    return <MotionTag className={className}>{text}</MotionTag>;
  }

  const parts = mode === 'words' ? text.split(' ') : text.split('\n');

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.045 } },
      }}
    >
      {parts.map((part, index) => (
        <span
          className="inline-block overflow-hidden pb-[0.16em] -mb-[0.16em]"
          key={`${part}-${index}`}
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '110%', opacity: 0, filter: 'blur(8px)' },
              visible: {
                y: '0%',
                opacity: 1,
                filter: 'blur(0px)',
                transition: { duration: 0.62, ease: cinematicEase },
              },
            }}
          >
            {part}
          </motion.span>
          {mode === 'words' && index < parts.length - 1 ? ' ' : null}
        </span>
      ))}
    </MotionTag>
  );
}

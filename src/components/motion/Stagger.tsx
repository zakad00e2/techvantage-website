'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  buildRevealVariants,
  defaultViewport,
  staggerContainer,
  type MotionIntensity,
} from './constants';

type StaggerTag = 'div' | 'ul' | 'section';

type StaggerProps = {
  children: React.ReactNode;
  as?: StaggerTag;
  className?: string;
  childClassName?: string;
  intensity?: MotionIntensity;
};

const motionTags = {
  div: motion.div,
  ul: motion.ul,
  section: motion.section,
};

export default function Stagger({
  children,
  as = 'div',
  className = '',
  childClassName = '',
  intensity = 'default',
}: StaggerProps) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motionTags[as];
  const childVariants = buildRevealVariants('up', intensity);

  if (reduceMotion) {
    return <MotionTag className={className}>{children}</MotionTag>;
  }

  return (
    <MotionTag
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
    >
      {React.Children.map(children, (child, index) => (
        <motion.div
          className={childClassName}
          variants={childVariants}
          key={React.isValidElement(child) && child.key ? child.key : index}
        >
          {child}
        </motion.div>
      ))}
    </MotionTag>
  );
}

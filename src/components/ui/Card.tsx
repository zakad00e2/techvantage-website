/**
 * Card Component
 * Versatile card with header, body, footer, and hover effects.
 */
import React from 'react';
import { MotionCard } from '@/components/motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  border?: boolean;
}

const paddingStyles: Record<string, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export default function Card({
  children,
  className = '',
  hover = false,
  padding = 'md',
  border = true,
}: CardProps) {
  const cardClassName = `
    bg-white rounded-2xl
    ${border ? 'border border-neutral-200' : ''}
    ${hover ? 'shadow-sm hover:shadow-2xl hover:shadow-primary-950/10 transition-shadow duration-300' : 'shadow-sm'}
    ${paddingStyles[padding]}
    ${className}
  `;

  if (hover) {
    return (
      <MotionCard className={cardClassName}>
        {children}
      </MotionCard>
    );
  }

  return <div className={cardClassName}>{children}</div>;
}

/* Card sub-components for composition */
export function CardHeader({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mb-4 ${className}`}>{children}</div>;
}

export function CardBody({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

export function CardFooter({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mt-6 pt-4 border-t border-neutral-100 ${className}`}>{children}</div>;
}

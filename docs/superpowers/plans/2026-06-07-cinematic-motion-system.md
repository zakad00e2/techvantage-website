# Cinematic Motion System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a bold, cinematic, Framer-like motion system across the website using Motion for React and Lenis while keeping RTL, accessibility, and performance intact.

**Architecture:** Add a small shared motion layer under `src/components/motion`, wrap the locale layout with client-only providers, then integrate motion primitives into shared UI components and public pages. Keep content visible during server render and degrade to normal scrolling/visible content when animation is unavailable or reduced motion is requested.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind CSS 4, `motion` imported from `motion/react`, `lenis` for smooth scrolling, TypeScript, ESLint, Next production build.

---

## File Structure

- Create `src/components/motion/constants.ts`: shared easing, duration, viewport, and variant helpers.
- Create `src/components/motion/MotionProvider.tsx`: client wrapper for Motion configuration and Lenis smooth scrolling.
- Create `src/components/motion/PageTransition.tsx`: route-aware page transition wrapper.
- Create `src/components/motion/Reveal.tsx`: safe viewport reveal primitive.
- Create `src/components/motion/Stagger.tsx`: staggered child reveal primitive.
- Create `src/components/motion/TextReveal.tsx`: heading reveal primitive for hero and section titles.
- Create `src/components/motion/MotionCard.tsx`: hover lift, perspective tilt, and glow primitive.
- Create `src/components/motion/Parallax.tsx`: scroll-linked decorative parallax primitive.
- Create `src/components/motion/index.ts`: central exports.
- Modify `src/app/globals.css`: motion tokens, cinematic background helpers, reduced-motion CSS.
- Modify `src/app/[locale]/layout.tsx`: wrap body content with `MotionProvider` and `PageTransition`.
- Modify `src/components/ui/Card.tsx`: support MotionCard-powered hover without changing existing card API.
- Modify `src/components/ui/Button.tsx`: add tactile hover/tap classes and keep button API unchanged.
- Modify `src/components/ui/Section.tsx`: add optional reveal handling for section headers.
- Modify `src/components/ui/Accordion.tsx`: replace abrupt height transitions with Motion animations.
- Modify `src/components/layout/Header.tsx`: animate header state, mega menu, and mobile menu.
- Modify `src/components/layout/Footer.tsx`: add staggered footer reveal and social link motion.
- Modify all public page files under `src/app/[locale]`: compose shared primitives into hero, grids, CTAs, articles, forms, legal product, and service details.
- Modify `package.json` and `package-lock.json`: install `motion` and `lenis`.

## Scope Check

The approved spec is one cohesive subsystem: a shared site-wide motion system. It does not need to be split into separate specs. The implementation is split by foundation, shared primitives, shared components, page integration, and verification so each task remains independently testable.

---

### Task 1: Install Motion Dependencies

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`

- [ ] **Step 1: Install packages**

Run:

```powershell
npm install motion lenis
```

Expected: `package.json` gains `motion` and `lenis`; `package-lock.json` updates without install errors.

- [ ] **Step 2: Confirm dependency entries**

Run:

```powershell
node -e "const p=require('./package.json'); console.log({motion:p.dependencies.motion, lenis:p.dependencies.lenis})"
```

Expected: output includes non-empty versions for both `motion` and `lenis`.

- [ ] **Step 3: Commit dependency install**

Run:

```powershell
git add package.json package-lock.json
git commit -m "chore: add motion dependencies"
```

Expected: commit succeeds and includes only dependency files.

---

### Task 2: Add Shared Motion Constants

**Files:**
- Create: `src/components/motion/constants.ts`

- [ ] **Step 1: Create shared constants**

Create `src/components/motion/constants.ts`:

```ts
export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none';
export type MotionIntensity = 'subtle' | 'default' | 'bold';

export const cinematicEase = [0.16, 1, 0.3, 1] as const;
export const swiftEase = [0.22, 1, 0.36, 1] as const;

export const motionDurations = {
  fast: 0.22,
  base: 0.45,
  slow: 0.7,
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

export function getOffset(direction: RevealDirection, intensity: MotionIntensity = 'default') {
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
) {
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

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};
```

- [ ] **Step 2: Type-check this isolated addition**

Run:

```powershell
npx tsc --noEmit --pretty false
```

Expected: no new TypeScript errors caused by `constants.ts`.

- [ ] **Step 3: Commit constants**

Run:

```powershell
git add src/components/motion/constants.ts
git commit -m "feat: add cinematic motion constants"
```

Expected: commit succeeds with the new constants file.

---

### Task 3: Add Motion Provider And Route Transition

**Files:**
- Create: `src/components/motion/MotionProvider.tsx`
- Create: `src/components/motion/PageTransition.tsx`
- Create: `src/components/motion/index.ts`
- Modify: `src/app/[locale]/layout.tsx`

- [ ] **Step 1: Create the provider**

Create `src/components/motion/MotionProvider.tsx`:

```tsx
'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import Lenis from 'lenis';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { cinematicEase } from './constants';

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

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

    lenisRef.current = lenis;
    let frame = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduceMotion]);

  return (
    <MotionConfig reducedMotion="user" transition={transition}>
      {children}
    </MotionConfig>
  );
}
```

- [ ] **Step 2: Create route transition wrapper**

Create `src/components/motion/PageTransition.tsx`:

```tsx
'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cinematicEase } from './constants';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 18, scale: 0.992 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.996 }}
        transition={{ duration: 0.45, ease: cinematicEase }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
```

- [ ] **Step 3: Create motion exports**

Create `src/components/motion/index.ts`:

```ts
export { default as MotionProvider } from './MotionProvider';
export { default as PageTransition } from './PageTransition';
export * from './constants';
```

- [ ] **Step 4: Wrap locale layout**

Modify `src/app/[locale]/layout.tsx` imports:

```tsx
import { MotionProvider, PageTransition } from '@/components/motion';
```

Replace the body provider block with:

```tsx
<body className="antialiased min-h-screen flex flex-col">
  <NextIntlClientProvider messages={messages}>
    <MotionProvider>
      <Header />
      <main className="flex-1 pt-16 md:pt-20">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </MotionProvider>
  </NextIntlClientProvider>
</body>
```

- [ ] **Step 5: Build-check provider integration**

Run:

```powershell
npm run build
```

Expected: build succeeds. If it fails because `MotionConfig` transition typing rejects the tuple, update the constants export to use `type Easing = [number, number, number, number]` from Motion or inline the tuple in the provider.

- [ ] **Step 6: Commit provider integration**

Run:

```powershell
git add src/components/motion/MotionProvider.tsx src/components/motion/PageTransition.tsx src/components/motion/index.ts src/app/[locale]/layout.tsx
git commit -m "feat: add smooth scrolling and page transitions"
```

Expected: commit succeeds with provider and layout files.

---

### Task 4: Add Reveal, Stagger, TextReveal, Parallax, And MotionCard

**Files:**
- Create: `src/components/motion/Reveal.tsx`
- Create: `src/components/motion/Stagger.tsx`
- Create: `src/components/motion/TextReveal.tsx`
- Create: `src/components/motion/Parallax.tsx`
- Create: `src/components/motion/MotionCard.tsx`
- Modify: `src/components/motion/index.ts`

- [ ] **Step 1: Create Reveal**

Create `src/components/motion/Reveal.tsx`:

```tsx
'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  buildRevealVariants,
  defaultViewport,
  type MotionIntensity,
  type RevealDirection,
} from './constants';

type RevealProps = {
  children: React.ReactNode;
  as?: 'div' | 'section' | 'article' | 'li' | 'span';
  className?: string;
  delay?: number;
  direction?: RevealDirection;
  intensity?: MotionIntensity;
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted || reduceMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  const MotionTag = motion[as];
  const variants = buildRevealVariants(direction, intensity);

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
```

- [ ] **Step 2: Create Stagger**

Create `src/components/motion/Stagger.tsx`:

```tsx
'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { buildRevealVariants, defaultViewport, staggerContainer, type MotionIntensity } from './constants';

type StaggerProps = {
  children: React.ReactNode;
  as?: 'div' | 'ul' | 'section';
  className?: string;
  childClassName?: string;
  intensity?: MotionIntensity;
};

export default function Stagger({
  children,
  as = 'div',
  className = '',
  childClassName = '',
  intensity = 'default',
}: StaggerProps) {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted || reduceMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  const MotionTag = motion[as];
  const childVariants = buildRevealVariants('up', intensity);

  return (
    <MotionTag
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
    >
      {React.Children.map(children, (child) => (
        <motion.div className={childClassName} variants={childVariants}>
          {child}
        </motion.div>
      ))}
    </MotionTag>
  );
}
```

- [ ] **Step 3: Create TextReveal**

Create `src/components/motion/TextReveal.tsx`:

```tsx
'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cinematicEase, defaultViewport } from './constants';

type TextRevealProps = {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  mode?: 'words' | 'lines';
};

export default function TextReveal({ text, as = 'h2', className = '', mode = 'words' }: TextRevealProps) {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const StaticTag = as;

  if (!mounted || reduceMotion) {
    return <StaticTag className={className}>{text}</StaticTag>;
  }

  const MotionTag = motion[as];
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
        <span className="inline-block overflow-hidden" key={`${part}-${index}`}>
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
```

- [ ] **Step 4: Create Parallax**

Create `src/components/motion/Parallax.tsx`:

```tsx
'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

type ParallaxProps = {
  children: React.ReactNode;
  className?: string;
  offset?: number;
  opacity?: [number, number];
};

export default function Parallax({ children, className = '', offset = 80, opacity }: ParallaxProps) {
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
```

- [ ] **Step 5: Create MotionCard**

Create `src/components/motion/MotionCard.tsx`:

```tsx
'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cinematicEase } from './constants';

type MotionCardProps = {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
};

export default function MotionCard({ children, className = '', disabled = false }: MotionCardProps) {
  const reduceMotion = useReducedMotion();
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const interactive = !disabled && !reduceMotion;

  return (
    <motion.div
      className={`motion-card relative overflow-hidden ${className}`}
      onMouseMove={(event) => {
        if (!interactive || !window.matchMedia('(pointer: fine)').matches) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        setRotate({
          x: ((y / rect.height) - 0.5) * -6,
          y: ((x / rect.width) - 0.5) * 6,
        });
      }}
      onMouseLeave={() => setRotate({ x: 0, y: 0 })}
      whileHover={interactive ? { y: -8, scale: 1.012 } : undefined}
      whileTap={interactive ? { scale: 0.988 } : undefined}
      animate={{ rotateX: rotate.x, rotateY: rotate.y }}
      transition={{ duration: 0.28, ease: cinematicEase }}
      style={{ transformPerspective: 900 }}
    >
      <span className="motion-card-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
```

- [ ] **Step 6: Export primitives**

Modify `src/components/motion/index.ts`:

```ts
export { default as MotionProvider } from './MotionProvider';
export { default as PageTransition } from './PageTransition';
export { default as Reveal } from './Reveal';
export { default as Stagger } from './Stagger';
export { default as TextReveal } from './TextReveal';
export { default as Parallax } from './Parallax';
export { default as MotionCard } from './MotionCard';
export * from './constants';
```

- [ ] **Step 7: Type-check primitives**

Run:

```powershell
npx tsc --noEmit --pretty false
```

Expected: TypeScript succeeds. If `motion[as]` typing fails, replace the dynamic lookup with a local mapping object keyed by allowed tags.

- [ ] **Step 8: Commit primitives**

Run:

```powershell
git add src/components/motion
git commit -m "feat: add reusable motion primitives"
```

Expected: commit succeeds with only motion primitive files.

---

### Task 5: Add Global Motion CSS And Shared UI Polish

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/ui/Card.tsx`
- Modify: `src/components/ui/Button.tsx`
- Modify: `src/components/ui/Section.tsx`

- [ ] **Step 1: Add CSS motion helpers**

Append to `src/app/globals.css`:

```css
:root {
  --motion-ease-cinematic: cubic-bezier(0.16, 1, 0.3, 1);
  --motion-glow-primary: 0 24px 80px rgba(27, 77, 255, 0.22);
  --motion-glow-secondary: 0 18px 60px rgba(255, 130, 16, 0.18);
}

.cinematic-hero {
  isolation: isolate;
}

.cinematic-hero::before {
  content: "";
  position: absolute;
  inset: -20%;
  z-index: 0;
  background:
    radial-gradient(circle at 18% 18%, rgba(255, 130, 16, 0.22), transparent 28%),
    radial-gradient(circle at 78% 24%, rgba(99, 125, 255, 0.24), transparent 30%),
    radial-gradient(circle at 48% 86%, rgba(27, 77, 255, 0.18), transparent 34%);
  filter: blur(12px);
  animation: cinematic-drift 14s var(--motion-ease-cinematic) infinite alternate;
}

.motion-card {
  transform-style: preserve-3d;
}

.motion-card:hover .motion-card-glow {
  opacity: 1;
}

.motion-card-glow {
  background:
    radial-gradient(circle at 22% 12%, rgba(255, 255, 255, 0.7), transparent 18%),
    linear-gradient(135deg, rgba(27, 77, 255, 0.12), rgba(255, 130, 16, 0.1));
}

.button-cinematic {
  position: relative;
  overflow: hidden;
  transform: translateZ(0);
}

.button-cinematic::after {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.35), transparent);
  transform: translateX(-120%);
  transition: transform 600ms var(--motion-ease-cinematic), opacity 300ms ease;
}

.button-cinematic:hover::after {
  opacity: 1;
  transform: translateX(120%);
}

@keyframes cinematic-drift {
  from {
    transform: translate3d(-2%, -1%, 0) scale(1);
  }
  to {
    transform: translate3d(2%, 1.5%, 0) scale(1.08);
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }

  .cinematic-hero::before {
    animation: none !important;
  }
}
```

- [ ] **Step 2: Upgrade Card hover path**

Modify `src/components/ui/Card.tsx` to import MotionCard:

```tsx
import { MotionCard } from '@/components/motion';
```

Replace the return block with:

```tsx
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
```

- [ ] **Step 3: Add button cinematic class**

In `src/components/ui/Button.tsx`, add `button-cinematic active:scale-[0.98] hover:-translate-y-0.5` to the button class list:

```tsx
className={`
  button-cinematic
  inline-flex items-center justify-center gap-2
  font-semibold rounded-xl cursor-pointer
  transition-all duration-200 ease-in-out
  hover:-translate-y-0.5 active:scale-[0.98]
  focus:outline-none focus:ring-2 focus:ring-offset-2
  disabled:opacity-50 disabled:cursor-not-allowed
  ${variantStyles[variant]}
  ${sizeStyles[size]}
  ${fullWidth ? 'w-full' : ''}
  ${className}
`}
```

- [ ] **Step 4: Add section reveal option**

Modify `src/components/ui/Section.tsx` imports:

```tsx
import { Reveal } from '@/components/motion';
```

Add a `reveal?: boolean;` prop to `SectionProps`, default it to `false`, and replace the return with:

```tsx
const content = (
  <section id={id} className={`${bgStyles[background]} ${paddingStyles[padding]} ${className}`}>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  </section>
);

if (!reveal) {
  return content;
}

return (
  <Reveal as="div" direction="up" intensity="subtle">
    {content}
  </Reveal>
);
```

- [ ] **Step 5: Run lint**

Run:

```powershell
npm run lint
```

Expected: ESLint succeeds or only reports pre-existing issues unrelated to these files. Fix any new issues in the touched files.

- [ ] **Step 6: Commit global and UI polish**

Run:

```powershell
git add src/app/globals.css src/components/ui/Card.tsx src/components/ui/Button.tsx src/components/ui/Section.tsx
git commit -m "feat: add cinematic UI motion polish"
```

Expected: commit succeeds with CSS and shared UI component changes.

---

### Task 6: Animate Header, Footer, And Accordions

**Files:**
- Modify: `src/components/layout/Header.tsx`
- Modify: `src/components/layout/Footer.tsx`
- Modify: `src/components/ui/Accordion.tsx`

- [ ] **Step 1: Animate header menus**

In `src/components/layout/Header.tsx`, import Motion:

```tsx
import { AnimatePresence, motion } from 'motion/react';
import { cinematicEase } from '@/components/motion';
```

Wrap the mega menu conditional with `AnimatePresence` and render the dropdown as:

```tsx
<AnimatePresence>
  {link.hasMega && servicesOpen && (
    <motion.div
      className="absolute top-full start-1/2 -translate-x-1/2 rtl:translate-x-1/2 pt-2 w-[700px] z-50"
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.22, ease: cinematicEase }}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-neutral-100 p-6 grid grid-cols-2 gap-4">
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="flex items-start gap-3 p-3 rounded-xl hover:bg-primary-50 transition-colors group"
          >
            <Icon name={service.icon} size={24} className="text-primary-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">
                {service.title[locale]}
              </p>
              <p className="text-sm text-neutral-500 line-clamp-2 mt-0.5">
                {service.shortDescription[locale]}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </motion.div>
  )}
</AnimatePresence>
```

Wrap the mobile menu conditional with `AnimatePresence` and animate the root mobile menu:

```tsx
<AnimatePresence>
  {mobileMenuOpen && (
    <motion.div
      className="lg:hidden bg-white border-t border-neutral-100 shadow-lg"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.28, ease: cinematicEase }}
    >
      {/* keep existing mobile menu inner markup */}
    </motion.div>
  )}
</AnimatePresence>
```

- [ ] **Step 2: Add footer reveal**

In `src/components/layout/Footer.tsx`, import `Reveal` and `Stagger`:

```tsx
import { Reveal, Stagger } from '@/components/motion';
```

Wrap the main footer grid:

```tsx
<Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12" intensity="subtle">
  {/* existing footer columns */}
</Stagger>
```

Wrap the bottom bar contents:

```tsx
<Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4" intensity="subtle">
  {/* existing bottom bar content */}
</Reveal>
```

- [ ] **Step 3: Replace accordion transition with Motion**

In `src/components/ui/Accordion.tsx`, import:

```tsx
import { AnimatePresence, motion } from 'motion/react';
import { cinematicEase } from '@/components/motion';
```

Replace the answer panel with:

```tsx
<AnimatePresence initial={false}>
  {isOpen && (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.28, ease: cinematicEase }}
      className="overflow-hidden"
    >
      <div className="px-6 pb-5 text-neutral-600 leading-relaxed">
        {item.answer}
      </div>
    </motion.div>
  )}
</AnimatePresence>
```

- [ ] **Step 4: Run lint**

Run:

```powershell
npm run lint
```

Expected: no lint errors in `Header.tsx`, `Footer.tsx`, or `Accordion.tsx`.

- [ ] **Step 5: Commit shared component animations**

Run:

```powershell
git add src/components/layout/Header.tsx src/components/layout/Footer.tsx src/components/ui/Accordion.tsx
git commit -m "feat: animate shared navigation surfaces"
```

Expected: commit succeeds.

---

### Task 7: Animate Home Page

**Files:**
- Modify: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Import motion primitives**

Add:

```tsx
import { Parallax, Reveal, Stagger, TextReveal } from '@/components/motion';
```

- [ ] **Step 2: Upgrade home hero**

Change the hero section class to:

```tsx
<section className="cinematic-hero relative overflow-hidden bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white rtl:bg-gradient-to-bl">
```

Wrap the decorative grid:

```tsx
<Parallax className="absolute inset-0 bg-grid-pattern opacity-10" offset={60}>
  <span aria-hidden="true" />
</Parallax>
```

Replace the hero copy block content with:

```tsx
<div className="max-w-4xl">
  <Reveal direction="down" intensity="bold">
    <Badge variant="secondary" size="md" className="mb-6">
      <Icon name="rocket" size={16} className="inline-block me-1 align-text-bottom" /> {locale === 'ar' ? 'حلول رقمية متكاملة' : 'Enterprise Digital Solutions'}
    </Badge>
  </Reveal>
  <TextReveal
    as="h1"
    text={t('heroTitle')}
    className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight"
  />
  <Reveal delay={0.12} direction="up" intensity="bold">
    <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed">
      {t('heroSubtitle')}
    </p>
  </Reveal>
  <Reveal delay={0.2} direction="up" intensity="bold">
    <div className="mt-10 flex flex-wrap gap-4">
      <Link href="/services">
        <Button variant="secondary" size="lg">
          {t('heroCta')}
        </Button>
      </Link>
      <Link href="/legal/product">
        <Button variant="white" size="lg">
          {t('heroSecondaryCta')}
        </Button>
      </Link>
    </div>
  </Reveal>
</div>
```

- [ ] **Step 3: Wrap stats, services, testimonials, blog, and CTA**

Wrap each repeated grid with `Stagger`, keeping the existing grid classes:

```tsx
<Stagger className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6" intensity="bold">
  {/* existing stat cards */}
</Stagger>
```

Use the same pattern for services, testimonials, and articles:

```tsx
<Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" intensity="default">
  {/* existing mapped links/cards */}
</Stagger>
```

Wrap the CTA inner block:

```tsx
<Reveal className="text-center max-w-3xl mx-auto" intensity="bold">
  {/* existing CTA heading, text, and button */}
</Reveal>
```

- [ ] **Step 4: Run focused lint**

Run:

```powershell
npm run lint -- src/app/[locale]/page.tsx
```

Expected: lint succeeds for the home page file.

- [ ] **Step 5: Commit home animation**

Run:

```powershell
git add src/app/[locale]/page.tsx
git commit -m "feat: add cinematic home page motion"
```

Expected: commit succeeds.

---

### Task 8: Animate Services, Blog, Contact, And Legal Pages

**Files:**
- Modify: `src/app/[locale]/services/page.tsx`
- Modify: `src/app/[locale]/services/[slug]/page.tsx`
- Modify: `src/app/[locale]/blog/page.tsx`
- Modify: `src/app/[locale]/blog/[slug]/page.tsx`
- Modify: `src/app/[locale]/contact/page.tsx`
- Modify: `src/app/[locale]/legal/page.tsx`
- Modify: `src/app/[locale]/legal/product/page.tsx`
- Modify: `src/app/[locale]/legal/product/ProductSections.tsx`
- Modify: `src/app/[locale]/privacy/page.tsx`
- Modify: `src/app/[locale]/legal/product/FAQSection.tsx`

- [ ] **Step 1: Apply a consistent page hero pattern**

For each page hero file, import:

```tsx
import { Reveal, Stagger, TextReveal } from '@/components/motion';
```

For hero headings, replace direct headings with:

```tsx
<TextReveal
  as="h1"
  text={t('title')}
  className="text-4xl md:text-5xl lg:text-6xl font-extrabold"
/>
```

If the page uses a differently named translation key, keep that key. For example, legal overview uses `t('overviewTitle')`.

- [ ] **Step 2: Apply grid stagger pattern**

For service grids, blog cards, pricing cards, product feature groups, and related article grids, wrap the existing grid element:

```tsx
<Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" intensity="default">
  {/* existing mapped card children */}
</Stagger>
```

Keep the current responsive column classes if they differ. Do not change content or route links.

- [ ] **Step 3: Apply simpler article body reveal**

In article and policy pages, wrap only the hero metadata, cover image, and major adjacent sections with `Reveal`. Do not split long prose paragraphs into word animations.

Example:

```tsx
<Reveal intensity="subtle">
  <article className="prose max-w-none">
    {/* existing article body */}
  </article>
</Reveal>
```

- [ ] **Step 4: Animate contact form shell**

In `src/app/[locale]/contact/page.tsx`, wrap the contact form card and contact info blocks independently:

```tsx
<Stagger className="grid grid-cols-1 lg:grid-cols-2 gap-10" intensity="default">
  {/* existing contact form and info columns */}
</Stagger>
```

Do not change validation, labels, form action, or message keys.

- [ ] **Step 5: Run focused lint**

Run:

```powershell
npm run lint -- src/app/[locale]/services/page.tsx src/app/[locale]/services/[slug]/page.tsx src/app/[locale]/blog/page.tsx src/app/[locale]/blog/[slug]/page.tsx src/app/[locale]/contact/page.tsx src/app/[locale]/legal/page.tsx src/app/[locale]/legal/product/page.tsx src/app/[locale]/legal/product/ProductSections.tsx src/app/[locale]/privacy/page.tsx src/app/[locale]/legal/product/FAQSection.tsx
```

Expected: lint succeeds for touched files.

- [ ] **Step 6: Commit page coverage**

Run:

```powershell
git add src/app/[locale]/services/page.tsx src/app/[locale]/services/[slug]/page.tsx src/app/[locale]/blog/page.tsx src/app/[locale]/blog/[slug]/page.tsx src/app/[locale]/contact/page.tsx src/app/[locale]/legal/page.tsx src/app/[locale]/legal/product/page.tsx src/app/[locale]/legal/product/ProductSections.tsx src/app/[locale]/privacy/page.tsx src/app/[locale]/legal/product/FAQSection.tsx
git commit -m "feat: apply cinematic motion across pages"
```

Expected: commit succeeds.

---

### Task 9: Verify RTL, Reduced Motion, And Production Build

**Files:**
- Modify only files needed to fix issues found during verification.

- [ ] **Step 1: Run full lint**

Run:

```powershell
npm run lint
```

Expected: no lint errors. Fix touched-file lint errors before continuing.

- [ ] **Step 2: Run production build**

Run:

```powershell
npm run build
```

Expected: Next.js build completes successfully.

- [ ] **Step 3: Start local server**

Run:

```powershell
npm run dev
```

Expected: Next dev server starts, usually at `http://localhost:3000`.

- [ ] **Step 4: Browser-check representative routes**

Open these routes and inspect desktop and mobile widths:

```text
http://localhost:3000/ar
http://localhost:3000/ar/services
http://localhost:3000/ar/legal
http://localhost:3000/ar/legal/product
http://localhost:3000/ar/blog
http://localhost:3000/ar/contact
```

Expected:

- Header remains fixed and does not jump during page transitions.
- Hero animations are visible but text remains readable.
- RTL movement directions feel natural and do not push content off-screen.
- Smooth scrolling works with wheel and touch simulation.
- Cards do not tilt on touch-only/mobile simulation.
- Page transition finishes in under 500ms.

- [ ] **Step 5: Verify reduced motion**

In the browser dev tools, emulate `prefers-reduced-motion: reduce` and reload:

Expected:

- Smooth scrolling reverts to normal browser scrolling.
- Page content is visible immediately.
- Hero drift, parallax, scroll reveals, and card tilt stop.
- Menus, accordions, and navigation remain usable.

- [ ] **Step 6: Commit verification fixes**

If fixes were needed, run:

```powershell
git add src
git commit -m "fix: polish cinematic motion verification issues"
```

Expected: commit includes only verification fixes. If no fixes were needed, skip this commit.

---

### Task 10: Final Cleanliness Check

**Files:**
- No planned file modifications.

- [ ] **Step 1: Check git status**

Run:

```powershell
git status --short --branch
```

Expected: only pre-existing unrelated user changes remain, or a clean tree if all changes were part of this work.

- [ ] **Step 2: Summarize completed work**

Prepare a concise handoff with:

- Dependency versions installed.
- Motion primitives created.
- Pages covered.
- Verification commands and results.
- Any pre-existing unrelated dirty files left untouched.


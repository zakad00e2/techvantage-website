# Cinematic Motion System Design

## Goal

Upgrade the full website with a bold, cinematic motion language similar to
high-end Framer templates while preserving readability, accessibility, and
acceptable performance on mobile devices.

The system will use Motion for component animation and page transitions, and
Lenis for smooth scrolling. Motion must remain a progressive enhancement: all
content and navigation must work when animation is disabled.

## Experience Direction

The visual experience should feel confident, layered, and responsive rather
than decorative or constantly moving.

- Page entrances use a short fade and vertical slide.
- Headings, supporting copy, cards, and list items reveal in staggered groups.
- Hero backgrounds use restrained parallax, drifting glow, and grid movement.
- Interactive cards gain lift, subtle tilt, image scale, and directional light.
- Buttons gain tactile press, hover lift, and soft glow feedback.
- Section transitions use scale, opacity, and depth to create visual rhythm.
- Navigation menus and accordions animate height, opacity, and position.

Motion intensity will be lower on small screens, and all nonessential motion
will be disabled when the user prefers reduced motion.

## Architecture

### Runtime Providers

A client-side `MotionProvider` will be added near the locale layout root. It
will initialize Lenis, synchronize its animation frame loop, and disable smooth
scrolling for reduced-motion users.

A route-aware `PageTransition` wrapper will animate the page content when the
current pathname changes. The transition target is 450ms with a 500ms maximum,
and will not block navigation with a loading screen.

### Shared Motion Primitives

Reusable client components will keep animation behavior consistent and avoid
duplicating viewport logic across pages:

- `Reveal`: fade and slide an element into view once.
- `Stagger`: coordinate sequential child reveals.
- `MotionCard`: add lift, subtle perspective tilt, and hover light.
- `Parallax`: move decorative elements relative to scroll progress.
- `TextReveal`: reveal hero and major section headings by line or word.
- `PageTransition`: animate route content on pathname changes.

Each primitive will accept conservative options such as delay, direction,
distance, and intensity. Pages should compose these primitives rather than
define unrelated animation variants inline.

### Styling Tokens

Global CSS will define shared timing, easing, glow, perspective, and reduced
motion behavior. The preferred cinematic easing curve will be reused across
components so the site feels like one system.

The existing blue and orange palette remains unchanged. Motion will emphasize
the current visual identity through soft blue glows, orange accents, layered
gradients, and subtle grid movement.

## Page Coverage

The motion system applies to all public pages:

- Home
- Services overview and service detail pages
- Legal overview and product pages
- Blog listing and article pages
- Contact, privacy, legal, not-found, and loading surfaces
- Shared header, mega menu, mobile menu, footer, buttons, cards, accordions,
  pricing controls, and form elements

The home page receives the richest treatment. Content-heavy article and policy
pages use simpler reveals and avoid distracting parallax.

## Key Behaviors

### Smooth Scrolling

Lenis will provide smooth wheel and touch-compatible scrolling where
appropriate. Anchor navigation and browser history behavior must remain
functional. Smooth scrolling will be disabled for reduced-motion users and may
use reduced interpolation on mobile.

### Page Transitions

On pathname changes, the outgoing page fades and shifts slightly, then the
incoming page fades upward into place. The header remains stable. The new page
scroll position follows normal Next.js navigation behavior, and transitions
must not delay route interaction longer than the visual duration.

### Scroll Reveals

Sections reveal only when approaching the viewport. Repeated card grids use a
short stagger capped to prevent long waits. Reveals run once by default so
scrolling backward does not repeatedly replay the whole page.

### Cinematic Hero Treatment

Major hero sections use layered gradient glows, parallax background patterns,
and staggered text and action reveals. The home hero may include a scroll-linked
scale and opacity shift as it leaves the viewport.

### Interactive Surfaces

Cards use subtle pointer-based tilt only on devices with a precise pointer.
Touch devices receive lift and scale feedback without perspective tracking.
Images scale gently within their existing crop. Buttons use short spring-like
feedback without layout shifts.

## Accessibility And Performance

- Respect `prefers-reduced-motion` across Motion, Lenis, and CSS.
- Keep content visible by default during server rendering.
- Use transforms and opacity for most animation to avoid layout thrashing.
- Avoid continuous pointer tracking on touch devices.
- Avoid scroll-linked animation on long article body text.
- Keep animation durations short enough that navigation remains responsive.
- Preserve keyboard focus, semantic structure, and focus-visible styles.
- Lazy-load or defer noncritical animation code where practical.

## Failure Handling

If JavaScript, Motion, or Lenis fails to initialize, the site remains fully
readable and navigable with normal browser scrolling. Motion primitives must
render their children without depending on animation state for visibility.

## Verification

Implementation will be verified with:

- ESLint and production build.
- Desktop and mobile visual checks across representative pages.
- RTL layout checks for all transformed and directional motion.
- Keyboard navigation checks for menus, accordions, links, and forms.
- Reduced-motion checks to confirm smooth scrolling and decorative motion stop.
- Navigation checks to confirm page transitions do not break history or scroll.
- Performance inspection for excessive layout shifts or dropped frames.

## Scope Boundaries

This work adds a shared motion system and integrates it into existing pages. It
does not redesign page content, change the information architecture, replace
the current brand palette, or add heavy pinned-scroll storytelling sections.

# Latest Articles Images Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add three realistic internet-sourced photos to the latest-articles cards on the home page.

**Architecture:** Generate three project-local raster assets matching the existing article `coverImage` paths, then render those paths with Next.js `Image` inside the existing card layout. Keep article data and card content unchanged.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS, Next.js Image

---

### Task 1: Download Article Photos

**Files:**
- Create: `public/images/blog/legal-tech.jpg`
- Create: `public/images/blog/digital-transformation.jpg`
- Create: `public/images/blog/cloud-security.jpg`

- [ ] Download a realistic legal/justice photo from Unsplash and save it as `legal-tech.jpg`.
- [ ] Download a realistic technology workspace photo from Unsplash and save it as `digital-transformation.jpg`.
- [ ] Download a realistic server/data-center photo from Unsplash and save it as `cloud-security.jpg`.
- [ ] Resize/crop each image to `1600x900` and confirm each image is a valid raster image.

### Task 2: Render Images in Latest-Article Cards

**Files:**
- Modify: `src/app/[locale]/page.tsx`

- [ ] Import `Image` from `next/image`.
- [ ] Replace the generic icon placeholder with a responsive image using `article.coverImage`.
- [ ] Add `object-cover` and a subtle hover scale transition while preserving the existing card dimensions and content.

### Task 3: Verify

**Files:**
- Verify: `public/images/blog/*.jpg`
- Verify: `src/app/[locale]/page.tsx`

- [ ] Run `npm run lint` and confirm it exits successfully.
- [ ] Run `npm run build` and confirm it exits successfully.
- [ ] Inspect the home page and confirm the three images load and crop correctly.

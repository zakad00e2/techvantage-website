# Latest Articles Images Design

## Goal

Replace the generic icon placeholders in the home page's latest-articles cards with realistic internet-sourced photos that make each article topic immediately recognizable.

## Visual Direction

- Use realistic professional photos from free-to-use internet sources.
- Prefer a clean corporate/editorial look that fits the existing site.
- Keep the images bright or balanced enough to integrate with the light articles section.
- Avoid visible logos, watermarks, or distracting readable text.
- Keep the main subject near the center so responsive cropping does not hide important details.

## Article Images

1. `legal-tech.jpg`: A realistic legal/justice desk photo.
2. `digital-transformation.jpg`: A realistic team-and-laptops technology workspace photo.
3. `cloud-security.jpg`: A realistic data-center/server-rack photo.

## Sources

- Legal technology: Unsplash photo by Sasun Bughdaryan.
- Digital transformation: Unsplash photo by Marvin Meyer.
- Cloud security: Unsplash photo by Taylor Vick.

## Integration

- Save the final assets under `public/images/blog/`.
- Use the existing `coverImage` values from `src/content/articles.ts`.
- Render article images with Next.js `Image` in the three latest-article cards on the home page.
- Use a consistent `16:9` image area with `object-cover`.
- Add a subtle scale-up effect on card hover.
- Keep the existing card content, spacing, and links unchanged.

## Scope

This change covers only the three cards shown in the home page's latest-articles section. The fourth article image and broader blog/article-page image integration are outside this change.

## Verification

- Confirm all three images load on both Arabic and English home pages.
- Confirm images crop cleanly on mobile, tablet, and desktop widths.
- Run lint and the production build.

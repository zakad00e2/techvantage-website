# Latest Articles Images Design

## Goal

Replace the generic icon placeholders in the home page's latest-articles cards with modern technical illustrations that make each article topic immediately recognizable.

## Visual Direction

- Use polished, simplified 3D technical illustrations.
- Use a consistent blue, cyan, teal, and subtle violet palette that fits the existing site.
- Keep backgrounds clean and bright enough to integrate with the light articles section.
- Do not include words, logos, watermarks, or UI text inside the images.
- Keep the main subject near the center so responsive cropping does not hide important details.

## Article Images

1. `legal-tech.jpg`: A balanced legal scale combined with connected digital nodes, a secure document, and subtle AI circuitry.
2. `digital-transformation.jpg`: A structured path connecting legacy blocks to a modern cloud and analytics system.
3. `cloud-security.jpg`: A cloud protected by a translucent shield, surrounded by secure data connections.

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

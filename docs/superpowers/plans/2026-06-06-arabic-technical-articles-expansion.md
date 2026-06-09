# Arabic Technical Articles Expansion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expand the Arabic body content for the four existing blog articles into comprehensive technical guides for IT specialists and technical managers.

**Architecture:** The site uses file-based content in `src/content/articles.ts`; article pages render the localized `content` field as trusted HTML. The implementation will update only Arabic HTML strings and shared reading-time numbers while preserving all English fields and existing routing/UI behavior.

**Tech Stack:** Next.js 16 App Router, TypeScript, next-intl, HTML strings inside TypeScript content data, npm lint/build validation.

---

## File Structure

- Modify: `src/content/articles.ts`
  - Replace each article's `content.ar` HTML string with a longer Arabic technical guide.
  - Update each article's `readTime` number to match the expanded Arabic content.
  - Leave English content, slugs, titles, excerpts, authors, categories, tags, images, and dates unchanged.

No new UI components, routes, data types, or content loaders are needed.

---

### Task 1: Capture Baseline And Guard The Scope

**Files:**
- Inspect: `src/content/articles.ts`

- [ ] **Step 1: Confirm current dirty files**

Run:

```powershell
git status --short
```

Expected: unrelated existing modifications may appear in `src/app/[locale]/page.tsx`, `src/messages/ar.json`, and `src/messages/en.json`. Do not modify or revert them.

- [ ] **Step 2: Save baseline hashes for English article content**

Run:

```powershell
@'
const fs = require("fs");
const crypto = require("crypto");
const source = fs.readFileSync("src/content/articles.ts", "utf8");
const matches = [...source.matchAll(/en: `([\s\S]*?)`,\r?\n\s+ar: `/g)];
const hashes = matches.map((match, index) => ({
  article: index + 1,
  hash: crypto.createHash("sha256").update(match[1]).digest("hex")
}));
console.log(JSON.stringify(hashes, null, 2));
'@ | node
```

Expected: four SHA-256 hashes are printed. Keep this output available for comparison after editing.

---

### Task 2: Expand Arabic Article Content

**Files:**
- Modify: `src/content/articles.ts`

- [ ] **Step 1: Replace Arabic HTML strings**

Use the existing article objects and replace only each `content.ar` template literal. The new content must follow this structure for every article:

```html
<h2>...</h2>
<p>...</p>
<h3>...</h3>
<p>...</p>
<ul>
<li><strong>...</strong> ...</li>
<li><strong>...</strong> ...</li>
</ul>
<h3>...</h3>
<p>...</p>
```

Required coverage by slug:

```text
future-of-legal-tech-2026:
- legal technology architecture
- AI-assisted legal workflows
- data governance and model validation
- cloud integration and interoperability
- phased adoption roadmap
- technical metrics

digital-transformation-roadmap:
- current-state assessment
- target architecture
- delivery governance
- legacy modernization
- integration risk management
- transformation metrics

cloud-security-best-practices:
- shared responsibility model
- IAM and least privilege
- encryption and key management
- network segmentation and logging
- automation, incident response, and recovery
- prioritized security checklist

ai-powered-business-intelligence:
- data platform foundations
- AI insight discovery and forecasting
- semantic layer and natural-language analytics
- data quality and model governance
- monitoring and failure modes
- BI success metrics
```

Use natural Modern Standard Arabic and write for technical specialists. English acronyms such as `AI`, `IAM`, `API`, `SLA`, `ETL`, and `BI` may stay in English when useful.

- [ ] **Step 2: Update reading times**

Set the shared `readTime` values in `src/content/articles.ts` to:

```typescript
future-of-legal-tech-2026: 11
digital-transformation-roadmap: 12
cloud-security-best-practices: 11
ai-powered-business-intelligence: 12
```

Expected: the blog cards and article header show longer reading times that better match the Arabic content.

---

### Task 3: Validate Content Integrity

**Files:**
- Inspect: `src/content/articles.ts`

- [ ] **Step 1: Confirm all four Arabic article bodies are expanded**

Run:

```powershell
@'
const fs = require("fs");
const source = fs.readFileSync("src/content/articles.ts", "utf8");
const slugs = [...source.matchAll(/slug: '([^']+)'/g)].map((match) => match[1]);
const arBodies = [...source.matchAll(/ar: `([\s\S]*?)`,?\r?\n\s+},\r?\n\s+author:/g)].map((match) => match[1]);
const report = arBodies.map((body, index) => ({
  slug: slugs[index],
  words: (body.replace(/<[^>]+>/g, " ").match(/[\u0600-\u06FF]+|[A-Za-z0-9]+/g) || []).length,
  h2: (body.match(/<h2>/g) || []).length,
  h3: (body.match(/<h3>/g) || []).length,
  lists: (body.match(/<ul>/g) || []).length
}));
console.log(JSON.stringify(report, null, 2));
'@ | node
```

Expected: four entries are printed. Each entry has at least 800 counted tokens, at least one `<h2>`, at least five `<h3>` elements, and at least two `<ul>` lists.

- [ ] **Step 2: Confirm English content stayed unchanged**

Run the same hash command from Task 1, Step 2.

Expected: the four English hashes match the baseline exactly.

- [ ] **Step 3: Check the diff scope**

Run:

```powershell
git diff -- src/content/articles.ts
```

Expected: only `content.ar` strings and `readTime` numbers changed in `src/content/articles.ts`.

---

### Task 4: Run Repository Verification

**Files:**
- Verify: repository root

- [ ] **Step 1: Run lint**

Run:

```powershell
npm run lint
```

Expected: ESLint completes without errors.

- [ ] **Step 2: Run production build**

Run:

```powershell
npm run build
```

Expected: Next.js compiles successfully and generates localized blog pages without TypeScript or rendering errors.

- [ ] **Step 3: Review final working tree**

Run:

```powershell
git status --short
```

Expected: `src/content/articles.ts` is modified by this task. Pre-existing unrelated changes may still appear and must remain untouched.

---

## Self-Review

- Spec coverage: The plan updates only Arabic content, preserves English content, updates reading times, and validates lint/build output.
- Placeholder scan: No deferred requirements remain; article-specific content coverage is explicit.
- Type consistency: The implementation keeps the existing `Article` interface unchanged and uses the existing `content.ar` and `readTime` fields.

# Blog Setup - Complete Guide

## Overview

This project uses a simple, file-based blog system where article content is stored in a TypeScript data file and rendered with MDC (Markdown Components). This keeps the site type-safe and easy to edit without runtime file-system parsing.

## Structure (canonical)

```
app/
├─ data/
│  └─ blog-articles.ts        # All blog articles (TypeScript array)
├─ composables/
│  └─ useBlog.ts              # Blog data access helpers
├─ pages/
│  ├─ blog.vue                # Blog list page (app/pages/blog or app/pages/blog/index.vue)
│  └─ blog/
│     └─ [slug].vue           # Individual article page
└─ content/                   # (optional) markdown files for reference; NOT required
   └─ README.md
```

Note: Unlike many Nuxt blogs that read `.md` files from `content/` at build time, this repo keeps articles in `app/data/blog-articles.ts` (see `app/data/blog-articles.ts`). The `content/` folder may contain reference docs but is not the canonical source of article content in this codebase (inference confirmed by the presence of `app/data/blog-articles.ts` and `app/composables/useBlog.ts`).

## How It Works (concise)

- Articles are authored as objects in `app/data/blog-articles.ts` (type `BlogArticle`).
- `@nuxtjs/mdc` renders Markdown strings stored in the `content` field to HTML (MDC supports Vue components inside markdown).
- `app/composables/useBlog.ts` exposes helpers to access the articles:
  - `getArticles()` — returns articles sorted by date.
  - `getArticleBySlug(slug)` — returns a single article or `null`.
  - `stripFrontmatter(content)` — available if you handle embedded frontmatter inside content strings.

## Adding a New Article (how-to)

Edit `app/data/blog-articles.ts` and append a new object to the exported `blogArticles` array. Example:

```text
const exampleArticle: BlogArticle = {
  slug: "my-new-article",
  title: "My Article Title",
  description: "Brief description for previews",
  date: "2025-11-19",
  author: "Your Name",
  authorImage: "https://api.dicebear.com/7.x/lorelei/svg?seed=you",
  image: "https://images.unsplash.com/photo-xxxxx",
  categories: ["Design", "Development"],
  readTime: "5 mins",
  featured: false,
  content: `
# My Article Title

Write your markdown here. Embedded Vue components are supported by @nuxtjs/mdc.
  `,
};
```

After saving, the site (dev server) will pick up the change via hot module reload.

## Why this approach?

- Simple: edit one TypeScript file to add or update posts.
- Type-safe: `BlogArticle` interface provides compile-time guarantees.
- Fast: no runtime FS parsing or build-time markdown imports required.
- Flexible: easy to migrate to file-based `.md` or headless CMS later.

## Routes / URLs

- Blog list: `/blog` (see `app/pages/blog.vue`) — the site's root (`/`) redirects to `/blog`.
- Individual article: `/blog/[slug]` (see `app/pages/blog/[slug].vue`).

## Rendering & Styling

- Markdown rendering is handled by `@nuxtjs/mdc` (configured in `nuxt.config.ts`).
- Article styles leverage Tailwind's typography plugin (`prose`), configured in `tailwind.config.js`.

## Developer pointers & where to look

- Article source: `app/data/blog-articles.ts` (primary source of truth).
- Data access: `app/composables/useBlog.ts` (shows sorting and lookup logic).
- Pages: `app/pages/blog.vue` and `app/pages/blog/[slug].vue` (routing and rendering).
- If you prefer file-based `.md` posts, consider migrating `app/data/blog-articles.ts` to `content/blog/*.md` and updating `useBlog` to read from the content dir.

## Notes & Inferences

- Inference: Although `content/` appears in repository listings, it is not used as the canonical article store — the TS data file is used instead. To confirm, inspect `app/data/blog-articles.ts` and `app/composables/useBlog.ts` (both are present in the repo).
- Confirm before migrating: ensure no external tooling expects `content/blog/*.md` files (search the codebase for `content/blog` references).

Example article fields you should provide when adding to `app/data/blog-articles.ts`:

- slug: string (e.g. "my-new-article")
- title: string
- description: string
- date: YYYY-MM-DD
- author: string
- authorImage: URL
- image: URL
- categories: string[]
- readTime: string (e.g. "5 mins")
- featured: boolean
- content: Markdown string (can include headings, lists, and embedded Vue components supported by `@nuxtjs/mdc`)

(When adding an article, provide the fields listed above and append the new object to the exported `blogArticles` array in `app/data/blog-articles.ts`. Set `content` to a Markdown string beginning with a top-level heading like `# Title`.)

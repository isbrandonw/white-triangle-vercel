# Blog Setup - Complete Guide

## Overview

Simple, file-based blog system using TypeScript data files and MDC for markdown rendering.

## Structure

```
app/
├── data/
│   └── blog-articles.ts          # All blog articles
├── composables/
│   └── useBlog.ts                # Blog data access
├── pages/
│   ├── blog.vue                  # Blog list page
│   └── blog/
│       └── [slug].vue            # Individual article page
└── content/
    └── blog/
        ├── README.md             # Documentation
        └── *.md                  # Reference markdown files
```

## How It Works

1. **Articles stored in TypeScript** - `app/data/blog-articles.ts`
   - Type-safe
   - No build-time file parsing
   - Fast and simple

2. **MDC for rendering** - `@nuxtjs/mdc` module
   - Renders markdown to HTML
   - Supports Vue components in markdown
   - Syntax highlighting included

3. **Composable for data access** - `useBlog()`
   - `getArticles()` - Returns all articles
   - `getArticleBySlug(slug)` - Returns specific article

### New: File-based content with `content/` (optional)

This project now supports adding markdown files under the `app/content/blog/` directory. When markdown files exist there, the site will prefer them over the legacy `app/data/blog-articles.ts` array.

- Add files like `app/content/blog/my-article.md` with YAML frontmatter and markdown body.
- The `useBlog()` composable will load those files (using Vite's glob imports) and expose the same API as before (`getArticles`, `getArticleBySlug`).
- Existing pages continue to work without changes; adding files is optional and non-breaking.

Example frontmatter:

```yaml
---
title: "My Article Title"
description: "Short description"
date: 2025-11-16
author: "Your Name"
image: "https://example.com/image.jpg"
categories:
   - Design
   - Development
readTime: "5 mins"
featured: false
---

Markdown content here...
```

## Adding a New Article

Edit `app/data/blog-articles.ts` and add:

```typescript
{
  slug: "my-new-article",
  title: "My Article Title",
  description: "Brief description for previews",
  date: "2024-02-15",
  author: "Your Name",
  authorImage: "https://api.dicebear.com/7.x/lorelei/svg?seed=you",
  image: "https://images.unsplash.com/photo-xxxxx",
  categories: ["Design", "Development"],
  readTime: "5 mins",
  featured: false,
  content: `
# My Article Title

Your markdown content here...

## Section

More content...
  `,
}
```

## Features

✅ **Blog list page** (`/blog`)
- Search articles
- Filter by category
- Featured article display
- Responsive grid layout

✅ **Individual article pages** (`/blog/[slug]`)
- Full markdown rendering with MDC
- Author information
- Categories
- Reading time
- Back to blog navigation

✅ **SEO Ready**
- Meta tags
- Open Graph tags
- Proper page titles

## Dependencies

- `@nuxtjs/mdc` - Markdown rendering
- No database required
- No CMS required

## Why This Approach?

- ✅ Simple - Just edit one TypeScript file
- ✅ Fast - No file system operations at runtime
- ✅ Type-safe - Full TypeScript support
- ✅ Flexible - Easy to migrate to CMS later
- ✅ Developer-friendly - Hot reload works perfectly
- ✅ No complexity - No build-time parsing or compilation

## URLs

- Blog list: `/blog`
- Individual article: `/blog/[slug]`
- Homepage redirects to: `/blog`

## Styling

Uses Tailwind's typography plugin (`prose` classes) for article content styling.

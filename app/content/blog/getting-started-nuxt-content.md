---
title: "Getting started with Nuxt Content"
description: "Add content-driven articles using @nuxt/content"
date: 2025-11-16
author: "Project Maintainer"
authorImage: https://api.dicebear.com/7.x/lorelei/svg?seed=maintainer
image: https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=2070&auto=format&fit=crop
categories:
  - Development
readTime: 3 mins
featured: false
---

# Getting started with Nuxt Content

This project now includes `@nuxt/content` so you can author markdown files under the `app/content/` directory and access them from server routes or components.

## Example

Create files under `app/content/blog/*.md` with frontmatter and markdown content like this one. Nuxt Content will index and provide them via the Content API:

```ts
const { $content } = useNuxtApp()
const articles = await $content('blog').fetch()
```

## Notes about MDC fences

Some legacy files in this repo use custom code fence label `mdc` to indicate MDC-processed blocks. Nuxt Content treats fenced code blocks as standard Markdown; if you need special processing for `mdc` blocks, we can add a rehype/remark plugin to transform them to HTML or Vue components.

## Next steps

- Move existing articles from `app/data/blog-articles.ts` into `app/content/blog/*.md` when ready.
- Use `$content()` in pages/composables to fetch articles.
- Optionally add a search index or pagination.


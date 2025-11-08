# Blog Article Management

This directory contains blog article markdown files for reference and content storage.

## Current Setup

Blog articles are currently managed in `app/data/blog-articles.ts` as a TypeScript array. This is a simple, straightforward approach that doesn't require additional dependencies.

## Adding a New Article

1. Open `app/data/blog-articles.ts`
2. Add a new object to the `blogArticles` array with the following structure:

```typescript
{
  slug: "your-article-slug",
  title: "Your Article Title",
  description: "A brief description shown in previews",
  date: "2024-02-15",
  author: "Your Name",
  authorImage: "https://api.dicebear.com/7.x/lorelei/svg?seed=yourname",
  image: "https://images.unsplash.com/photo-xxxxx",
  categories: ["Design", "Development"],
  readTime: "5 mins",
  featured: false,
  content: `
# Your Article Title

Your markdown content goes here...
  `,
}
```

## Article Fields

- **slug** (required): URL-friendly identifier (e.g., "my-article-title")
- **title** (required): The article title
- **description** (required): Brief description for previews and SEO
- **date** (required): Publication date in YYYY-MM-DD format
- **author** (required): Author name
- **authorImage** (optional): URL to author avatar
- **image** (required): Featured image URL
- **categories** (optional): Array of category tags
- **readTime** (optional): Estimated reading time (e.g., "5 mins")
- **featured** (optional): Set to `true` to feature on homepage (only one should be featured)
- **content** (required): Markdown content as a template string

## Writing Content

Use standard Markdown syntax for your article content:

- `#` for headings (H1)
- `##` for subheadings (H2)
- `###` for sub-subheadings (H3)
- `**bold**` for bold text
- `*italic*` for italic text
- `[link text](url)` for links
- `![alt text](image-url)` for images
- `` `code` `` for inline code
- Triple backticks for code blocks

## Categories

Common categories include:
- Design
- Development
- Research
- Presentation
- Marketing
- Sales

You can add new categories as needed. They will automatically appear in the sidebar filter.

## Featured Articles

Only one article should have `featured: true` at a time. This article will be displayed prominently at the top of the blog page.

## Slug Naming

Use lowercase with hyphens for slugs:
- ✅ `my-article-title`
- ❌ `My Article Title`
- ❌ `my_article_title`

The slug becomes the URL: `/blog/my-article-title`

## Images

For featured images, use high-quality images from:
- [Unsplash](https://unsplash.com/)
- Your own hosted images
- Other royalty-free image sources

Recommended image dimensions: 2000x1200px or similar aspect ratio.

## Preview Your Article

After adding your article to `blog-articles.ts`:
1. Save the file
2. The dev server will hot-reload automatically
3. Visit `/blog` to see your article in the list
4. Click through to `/blog/your-slug` to see the full article page

## Example Article

```typescript
{
  slug: "getting-started-nuxt-3",
  title: "Getting Started with Nuxt 3",
  description: "Learn the basics of building modern web applications with Nuxt 3",
  date: "2024-02-15",
  author: "John Doe",
  authorImage: "https://api.dicebear.com/7.x/lorelei/svg?seed=john",
  image: "https://images.unsplash.com/photo-1234567890",
  categories: ["Development", "Tutorial"],
  readTime: "10 mins",
  featured: false,
  content: `
# Getting Started with Nuxt 3

Learn the basics of building modern web applications with Nuxt 3.

## Introduction

Nuxt 3 is a powerful framework for building Vue.js applications...

## Installation

To get started, run:

\`\`\`bash
npx nuxi init my-app
\`\`\`

## Conclusion

Nuxt 3 makes it easy to build fast, modern web applications.
  `,
}
```

## Why This Approach?

This simple TypeScript-based approach:
- ✅ No additional dependencies required
- ✅ Type-safe with full TypeScript support
- ✅ Fast - no file system operations at runtime
- ✅ Easy to understand and maintain
- ✅ Hot-reload works perfectly
- ✅ Can easily migrate to a CMS later if needed

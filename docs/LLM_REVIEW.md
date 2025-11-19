LLM Review Guide — docs/

Purpose

This file tells an LLM (or reviewer) exactly how to review the repository `docs/` folder and which repository files to cross-check when summarizing the blog project.

Reading order (recommended):
1. `docs/BLOG-SETUP.md` — primary docs about the blog system (source of truth: `app/data/blog-articles.ts`).
2. `docs/cicd.yml` — CI/CD notes and Vercel guidance.
3. Cross-check the implementation files to confirm claims in docs:
   - `app/data/blog-articles.ts` — where `BlogArticle` objects live (canonical article store).
   - `app/composables/useBlog.ts` — composable functions: `getArticles()`, `getArticleBySlug(slug)`, `stripFrontmatter()`.
   - `nuxt.config.ts` — modules, color mode, css, imports (auto-imports for `tv` / `VariantProps`).
   - `tailwind.config.js` and `assets/css/tailwind.css` — theme tokens and typography.

What to extract (high-value items):
- Purpose of the project (one sentence).
- Where blog content is stored and how it is rendered.
- Key modules used and why (MDC, color-mode, motion, vueuse, nuxt/icon, nuxt/fonts).
- Routing: how `/` and `/blog` routes work and where pages live.
- Theming: dark-mode default, storage key (`american-story-color-mode`), CSS variable tokens.
- Deployment hints: `vercel.json` presence, recommended build commands (`pnpm build`, `pnpm generate`).
- Any mismatches between docs and code (explicitly flag differences and give file paths and line references).

Checklist for the LLM reviewer (mark as you go):
- [ ] Confirm where articles are stored (file path).
- [ ] Confirm how markdown is rendered (module and field used).
- [ ] Confirm routing files for blog list and article pages.
- [ ] Confirm Tailwind dark mode and the storage key for color mode.
- [ ] Confirm presence of `tv` auto-import and components auto-import config.
- [ ] Confirm Vercel config exists and list recommended deploy steps.

Sample prompt you can use (copy/paste):

"Please review `#file:docs` and then cross-check the implementation files listed in `docs/LLM_REVIEW.md`. Produce a short developer-facing summary covering: purpose, content source, rendering pipeline (MDC), routing, theming (Tailwind + color-mode), and deployment notes. Flag any mismatches between docs and code and point to the exact files/lines." 

Notes for humans

- If docs claim `.md` files in `content/blog/` are the canonical source, verify whether `content/blog` exists; in this repo the canonical source is `app/data/blog-articles.ts` (confirm by reading `app/composables/useBlog.ts`).
- Keep answers concrete: when making statements reference the exact file path and, if helpful, a function or variable name (e.g., `blogArticles` in `app/data/blog-articles.ts`).

If you want me to update these instructions or add an automated checklist script, say: "Add LLM helper script."

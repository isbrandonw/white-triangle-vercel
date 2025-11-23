Project development guidelines (white-triangle-ona)

This document captures project-specific knowledge to speed up onboarding and reduce friction for advanced contributors. It focuses on Nuxt 3, @nuxt/content + MDC, Tailwind CSS, and content workflows used in this repository.

Build and configuration

- Package manager and engines
  - Package manager: pnpm (see packageManager in package.json: pnpm@10.20.0). Use pnpm, not npm/yarn.
  - Node: use an actively supported LTS (>= 20.x recommended). Nuxt 3.20+ and Vite perform best on Node 20/22.
  - Type: ESM only ("type": "module"). Avoid CJS in new scripts.

- Core scripts
  - pnpm dev → start Nuxt dev server.
  - pnpm build → production build.
  - pnpm preview → preview the production build locally.
  - pnpm generate → prerender for static deployment (hybrid still possible).
  - pnpm postinstall runs nuxt prepare automatically.
  - pnpm check:frontmatter → validates required frontmatter on blog markdown files.
  - pnpm clean → wipe node_modules, .nuxt, .output, lockfile; then reinstall.

- Nuxt configuration
  - File: nuxt.config.ts.
    - compatibilityDate: 2024-11-01 and future.compatibilityVersion: 4 (Nuxt future flags enabled). If adjusting Nuxt minor versions, validate that these flags remain coherent.
    - Modules used: @nuxtjs/color-mode, motion-v/nuxt, @vueuse/nuxt, @nuxt/fonts, @nuxt/icon, @nuxtjs/mdc, @nuxt/content.
    - Components auto-registers from components/Ui (prefixed Ui) and components/ (global). Prefer colocated components under components/Ui for design system primitives.
    - Tailwind: global CSS at assets/css/tailwind.css; PostCSS includes tailwindcss and autoprefixer.
    - Color mode: preference dark, storage key american-story-color-mode, no class suffix.
    - Vite server: allowedHosts includes .gitpod.dev for remote dev environments.
    - @nuxt/content: markdown remark/rehype plugin arrays currently empty; MDC is enabled via @nuxtjs/mdc and content parsing. When adding plugins, ensure they don’t break MDC fences.

- Tailwind configuration
  - tailwind.config.js and @nuxtjs/tailwindcss in devDependencies.
  - The project relies on tailwind-variants and tailwind-merge; variants are imported via nuxt.config.ts (tv and VariantProps typed import). When extending variants, prefer type-safe VariantProps.

- Content location and format
  - Blog markdown: app/content/blog/*.md
  - Frontmatter must include: title, date, author, image. Optional: description, categories (array), readTime, featured (boolean), authorImage, order (number) for custom listing order.
  - Example frontmatter:
    ---
    title: Designing Systems That Scale
    slug: design-systems-guide
    date: 2024-05-23
    author: Jane Doe
    image: /images/blog/design-systems/cover.jpg
    description: Lessons learned building a DS in Nuxt.
    categories:
      - design
      - systems
    readTime: 7 min
    featured: true
    order: 10
    ---

Testing

This repository does not currently ship a formal unit/e2e test harness, but it includes a fast content integrity check that acts as a guardrail for the publishing workflow.

- Frontmatter validation
  - Script: scripts/check-frontmatter.js (ESM).
  - What it checks: presence of required keys in app/content/blog/*.md frontmatter (title, date, author, image). It performs a lightweight YAML-like parse that also supports simple arrays.
  - Run it:
    pnpm check:frontmatter
  - Expected success output (as of this repo):
    Frontmatter validation passed for <N> files.
  - On failure, it prints the missing keys per file and exits non-zero.

- Creating and running a simple demonstration test
  - You can temporarily experiment by adding a draft markdown file under app/content/blog to see the validator in action. For example, create app/content/blog/_draft-demo.md with intentionally missing keys, run pnpm check:frontmatter to observe failures, then delete the draft file. Do not commit drafts.
  - For a stricter pipeline, wire this script into CI as a pre-build step. Example GitHub Actions step:
    - run: pnpm i --frozen-lockfile
    - run: pnpm check:frontmatter

- Adding more checks
  - Extend scripts/check-frontmatter.js to validate date formats (YYYY-MM-DD), unique slugs, or enforce category whitelists.
  - If moving to a full test framework later:
    - Unit tests: vitest with happy-dom for Vue composables and utility functions. Nuxt provides a test-utils package if needed.
    - E2E: Playwright to exercise content rendering and navigations.
    - Keep tests in a /tests directory and add scripts: "test": "vitest run", "test:watch": "vitest".

Demonstration run (verified)

- The following was executed locally in this repository:
  - pnpm check:frontmatter → Frontmatter validation passed for 5 files.
  - This confirms the existing content set passes the baseline integrity checks.

Additional development information

- Content authoring and MDC
  - The project uses @nuxt/content with @nuxtjs/mdc. Markdown files may contain MDC fences and components. Ensure components referenced in content are globally registered or imported via content-driven components.
  - Prefer adding new posts under app/content/blog with clear, minimal frontmatter. Use order to manually influence listing ahead of featured/date sort; sort precedence is:
    1) order ascending when both have order
    2) entries with order come before entries without
    3) featured first
    4) newest first by date
  - The parsing and sort rules are implemented in app/composables/useBlog.ts. If you change frontmatter semantics, update both the validator script and the composable.

- Composables
  - useBlog loads raw markdown from app/content/blog via import.meta.glob(as: "raw") and parses a simple YAML-like frontmatter. It falls back to app/data/blog-articles.ts if no content files exist.
  - If you add new frontmatter keys that affect rendering, extend the Frontmatter interface and mapping in useBlog.ts.

- Code style and TypeScript
  - The repo uses strict-ish typing for content-derived structures. Prefer explicit interfaces and avoid any. Keep Frontmatter values serializable and JSON-compatible where possible.
  - Stick to ESM imports/exports across runtime and scripts.

- UI components and design system
  - Components under components/Ui are globally available with prefix Ui (via Nuxt components config). Use these primitives to maintain consistency. Add new primitives here and export typed variants using tailwind-variants.

- Environment and deployment
  - Vercel config: vercel.json exists; Nuxt 3 apps deploy cleanly to Vercel. Use pnpm on CI. Ensure NODE_VERSION aligns with local.
  - Remote dev: vite.server.allowedHosts includes .gitpod.dev; if using other ephemeral domains, extend this list.

- Troubleshooting
  - Content not appearing: verify file path is app/content/blog, slug uniqueness, and required frontmatter is present. Re-run pnpm check:frontmatter. Restart dev server after adding new files (Vite should hot-reload, but initial import.meta.glob may need a refresh).
  - Styling anomalies: confirm assets/css/tailwind.css is loaded and Tailwind config includes proper content globs. Tailwind VariantProps imports are configured via nuxt.config.ts imports section.
  - Build errors after dependency upgrades: review nuxt.config.ts future flags and compatibilityDate; align with Nuxt release notes.

Housekeeping

- Keep blog images under public/images/... and reference with absolute paths (/images/...). Avoid importing images from content files unless necessary.
- Do not commit experimental content or draft files. For experiments, create locally and delete after verifying the validator behavior.
- Use pnpm clean sparingly; it deletes pnpm-lock.yaml and will re-resolve versions.

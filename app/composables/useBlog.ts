import { blogArticles } from "~/data/blog-articles";

export interface BlogArticle {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  authorImage: string;
  image: string;
  categories: string[];
  readTime: string;
  featured: boolean;
  content: string;
}

export const useBlog = () => {
  // Parse YAML-like frontmatter from a raw markdown string
  const parseFrontmatter = (content: string) => {
    const frontmatterRegex = /^---\n([\s\S]*?)\n---/;
    const match = content.match(frontmatterRegex);

    if (!match) return {};

    const frontmatterText = match[1];
    const frontmatter: any = {};

    const lines = (frontmatterText || "").split("\n");
    let currentKey = "";
    let inArray = false;

    for (const line of lines) {
      if (line.trim().startsWith("-") && inArray) {
        frontmatter[currentKey].push(line.trim().substring(1).trim());
      } else if (line.includes(":")) {
        const parts = line.split(":");
        const key = parts[0] || "";
        const value = parts.slice(1).join(":").trim();
        currentKey = key.trim();

        if (value === "") {
          inArray = true;
          frontmatter[currentKey] = [];
        } else {
          inArray = false;
          // Remove quotes if present
          frontmatter[currentKey] = value.replace(/^['"]|['"]$/g, "");

          // Convert boolean strings
          if (frontmatter[currentKey] === "true")
            frontmatter[currentKey] = true;
          if (frontmatter[currentKey] === "false")
            frontmatter[currentKey] = false;
        }
      }
    }

    return frontmatter;
  };

  const stripFrontmatter = (content: string) => {
    return content.replace(/^---\n[\s\S]*?\n---\n/, "");
  };

  // Try to load markdown files from `content/blog/*.md` using Vite's import.meta.glob
  // This keeps the article.content as raw markdown (so the repo's MDC renderer continues to work)
  const loadContentArticles = async (): Promise<BlogArticle[]> => {
    // @ts-ignore - import.meta.glob typing in Nuxt/Vite environment
    // Path is relative to this file; the Nuxt app lives under `app/` and the
    // canonical content directory is `app/content`.
    const modules = import.meta.glob("../content/blog/*.md", {
      as: "raw",
    }) as Record<string, () => Promise<string>>;

    const entries = Object.entries(modules);
    if (entries.length === 0) return [];

    const results = await Promise.all(
      entries.map(async ([path, resolver]) => {
        const raw = await resolver();
        const fm = parseFrontmatter(raw);
        const body = stripFrontmatter(raw).trim();

        const slugFromPath = path.split("/").pop()?.replace(/\.md$/, "") || "";

        const article: BlogArticle = {
          slug: (fm.slug as string) || slugFromPath,
          title: (fm.title as string) || (fm.slug as string) || "Untitled",
          description: (fm.description as string) || "",
          date: (fm.date as string) || new Date().toISOString(),
          author: (fm.author as string) || "Unknown",
          authorImage: (fm.authorImage as string) || "",
          image: (fm.image as string) || "",
          categories: (fm.categories as string[]) || [],
          readTime: (fm.readTime as string) || "",
          featured: (fm.featured as boolean) || false,
          content: body,
        };

        return article;
      })
    );

    // Sort newest first
    return results.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  };

  const getArticles = async (): Promise<BlogArticle[]> => {
    const contentArticles = await loadContentArticles();
    if (contentArticles.length > 0) return contentArticles;

    // Fallback to the existing in-repo data array
    return blogArticles.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  };

  const getArticleBySlug = async (
    slug: string
  ): Promise<BlogArticle | null> => {
    const contentArticles = await loadContentArticles();
    if (contentArticles.length > 0) {
      return contentArticles.find((a) => a.slug === slug) || null;
    }

    return blogArticles.find((article) => article.slug === slug) || null;
  };

  return {
    getArticles,
    getArticleBySlug,
    stripFrontmatter,
  };
};

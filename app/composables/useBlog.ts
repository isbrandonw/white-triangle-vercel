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
  order?: number; // optional numeric ordering field from frontmatter
}

// Define a typed shape for frontmatter to avoid usage of `any`
export interface Frontmatter {
  slug?: string;
  title?: string;
  description?: string;
  date?: string;
  author?: string;
  authorImage?: string;
  image?: string;
  categories?: string[];
  readTime?: string;
  featured?: boolean;
  order?: number;
  [key: string]: string | boolean | number | string[] | undefined;
}

export const useBlog = () => {
  // Parse YAML-like frontmatter from a raw markdown string
  const parseFrontmatter = (content: string): Frontmatter => {
    const frontmatterRegex = /^---\n([\s\S]*?)\n---/;
    const match = content.match(frontmatterRegex);

    if (!match) return {};

    const frontmatterText = match[1];
    type ParsedValue = string | boolean | number | string[] | undefined;
    const frontmatter: Record<string, ParsedValue> = {};

    const lines = (frontmatterText || "").split("\n");
    let currentKey = "";
    let inArray = false;

    for (const line of lines) {
      // Only push list items when we have a valid currentKey and an array initialized
      if (currentKey && line.trim().startsWith("-") && inArray) {
        const arr = frontmatter[currentKey] as string[] | undefined;
        if (Array.isArray(arr)) {
          arr.push(line.trim().substring(1).trim());
        }
      } else if (line.includes(":")) {
        const parts = line.split(":");
        const key = parts[0] || "";
        const value = parts.slice(1).join(":").trim();
        currentKey = key.trim();

        if (value === "") {
          inArray = true;
          frontmatter[currentKey] = [] as string[];
        } else {
          inArray = false;
          // Remove quotes if present
          let parsedValue: any = value.replace(/^['"]|['"]$/g, "");

          // Convert boolean strings
          if (parsedValue === "true") parsedValue = true;
          if (parsedValue === "false") parsedValue = false;

          // Convert numeric strings to numbers when appropriate
          if (
            typeof parsedValue === "string" &&
            /^[-+]?\d+(?:\.\d+)?$/.test(parsedValue)
          ) {
            // integer or float
            parsedValue = Number(parsedValue);
          }

          frontmatter[currentKey] = parsedValue as ParsedValue;
        }
      }
    }

    return frontmatter as Frontmatter;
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
          order: typeof fm.order === "number" ? fm.order : undefined,
        };

        return article;
      })
    );

    return results.sort((a, b) => {
      // Both have order -> ascending numeric
      if (a.order != null && b.order != null) {
        if (a.order !== b.order) return a.order - b.order;
        // if equal, fall through to next checks
      }

      // If only one has an explicit order, that one comes first
      if (a.order != null && b.order == null) return -1;
      if (a.order == null && b.order != null) return 1;

      // featured first
      if (a.featured !== b.featured) return a.featured ? -1 : 1;

      // newest first by date
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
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

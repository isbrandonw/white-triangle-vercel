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

export const blogArticles: BlogArticle[] = [];

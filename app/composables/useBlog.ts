import { blogArticles } from '~/data/blog-articles';

export const useBlog = () => {
  const getArticles = async () => {
    return blogArticles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const getArticleBySlug = async (slug: string) => {
    return blogArticles.find(article => article.slug === slug) || null;
  };

  const parseFrontmatter = (content: string) => {
    const frontmatterRegex = /^---\n([\s\S]*?)\n---/;
    const match = content.match(frontmatterRegex);
    
    if (!match) return {};
    
    const frontmatterText = match[1];
    const frontmatter: any = {};
    
    const lines = frontmatterText.split('\n');
    let currentKey = '';
    let inArray = false;
    
    for (const line of lines) {
      if (line.trim().startsWith('-') && inArray) {
        frontmatter[currentKey].push(line.trim().substring(1).trim());
      } else if (line.includes(':')) {
        const [key, ...valueParts] = line.split(':');
        const value = valueParts.join(':').trim();
        currentKey = key.trim();
        
        if (value === '') {
          inArray = true;
          frontmatter[currentKey] = [];
        } else {
          inArray = false;
          // Remove quotes if present
          frontmatter[currentKey] = value.replace(/^["']|["']$/g, '');
          
          // Convert boolean strings
          if (frontmatter[currentKey] === 'true') frontmatter[currentKey] = true;
          if (frontmatter[currentKey] === 'false') frontmatter[currentKey] = false;
        }
      }
    }
    
    return frontmatter;
  };

  const stripFrontmatter = (content: string) => {
    return content.replace(/^---\n[\s\S]*?\n---\n/, '');
  };

  return {
    getArticles,
    getArticleBySlug,
    stripFrontmatter,
  };
};

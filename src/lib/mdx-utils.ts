import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import { Article, Author, ArticleFrontmatter } from '@/types/content';

const contentDirectory = path.join(process.cwd(), 'content');

// Validation schemas
const requiredArticleFields: (keyof ArticleFrontmatter)[] = [
  'title',
  'slug', 
  'excerpt',
  'author',
  'authorSlug',
  'category',
  'publishedAt',
  'readingTime',
  'tags'
];

const requiredAuthorFields: (keyof Author)[] = [
  'name',
  'slug',
  'bio'
];

// Validation functions
function validateArticleFrontmatter(data: any, filePath: string): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Check required fields
  requiredArticleFields.forEach(field => {
    if (!data[field]) {
      errors.push(`Missing required field: ${field}`);
    }
  });
  
  // Validate date format
  if (data.publishedAt && isNaN(Date.parse(data.publishedAt))) {
    errors.push('Invalid publishedAt date format');
  }
  
  if (data.updatedAt && isNaN(Date.parse(data.updatedAt))) {
    errors.push('Invalid updatedAt date format');
  }
  
  // Validate arrays
  if (data.tags && !Array.isArray(data.tags)) {
    errors.push('Tags must be an array');
  }
  
  // Validate slug format
  if (data.slug && !/^[a-z0-9-]+$/.test(data.slug)) {
    errors.push('Slug must contain only lowercase letters, numbers, and hyphens');
  }
  
  // Validate reading time
  if (data.readingTime && (typeof data.readingTime !== 'number' || data.readingTime < 0)) {
    errors.push('Reading time must be a positive number');
  }
  
  return {
    isValid: errors.length === 0,
    errors: errors.map(error => `${filePath}: ${error}`)
  };
}

function validateAuthorFrontmatter(data: any, filePath: string): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Check required fields
  requiredAuthorFields.forEach(field => {
    if (!data[field]) {
      errors.push(`Missing required field: ${field}`);
    }
  });
  
  // Validate slug format
  if (data.slug && !/^[a-z0-9-]+$/.test(data.slug)) {
    errors.push('Slug must contain only lowercase letters, numbers, and hyphens');
  }
  
  // Validate social links if present
  if (data.social) {
    const socialFields = ['twitter', 'linkedin', 'website'];
    socialFields.forEach(field => {
      if (data.social[field] && !isValidUrl(data.social[field])) {
        errors.push(`Invalid ${field} URL format`);
      }
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors: errors.map(error => `${filePath}: ${error}`)
  };
}

function isValidUrl(string: string): boolean {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}

// Enhanced article processing with validation
export function getAllArticles(): { articles: Article[]; errors: string[] } {
  const articles: Article[] = [];
  const allErrors: string[] = [];
  
  function getArticlesFromDirectory(dirPath: string, category: string, subcategory?: string) {
    try {
      const files = fs.readdirSync(dirPath);
      
      files.forEach((file) => {
        if (file.endsWith('.mdx')) {
          const filePath = path.join(dirPath, file);
          const fileContent = fs.readFileSync(filePath, 'utf8');
          
          try {
            const { data, content } = matter(fileContent);
            
            // Validate frontmatter
            const validation = validateArticleFrontmatter(data, filePath);
            if (!validation.isValid) {
              allErrors.push(...validation.errors);
              return;
            }
            
            // Calculate reading time if not provided
            const calculatedReadingTime = Math.ceil(readingTime(content).minutes);
            
            const article: Article = {
              ...data,
              content,
              readingTime: data.readingTime || calculatedReadingTime,
              category: category,
              subcategory: subcategory || data.subcategory,
            } as Article;
            
            articles.push(article);
          } catch (error) {
            allErrors.push(`${filePath}: Error parsing MDX file - ${error instanceof Error ? error.message : 'Unknown error'}`);
          }
        }
      });
    } catch (error) {
      allErrors.push(`Directory not found: ${dirPath}`);
    }
  }
  
  // Recursively get all articles from category directories
  const postsDir = path.join(contentDirectory, 'posts');
  
  try {
    const categories = fs.readdirSync(postsDir);
    
    categories.forEach((category) => {
      const categoryPath = path.join(postsDir, category);
      const stat = fs.statSync(categoryPath);
      
      if (stat.isDirectory()) {
        // Check for subcategories
        const subcategories = fs.readdirSync(categoryPath);
        
        subcategories.forEach((sub) => {
          const subPath = path.join(categoryPath, sub);
          const subStat = fs.statSync(subPath);
          
          if (subStat.isDirectory()) {
            getArticlesFromDirectory(subPath, category, sub);
          } else if (sub.endsWith('.mdx')) {
            getArticlesFromDirectory(categoryPath, category);
          }
        });
      }
    });
  } catch (error) {
    allErrors.push('Posts directory not found');
  }
  
  // Sort by publication date (newest first)
  const sortedArticles = articles.sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  
  return {
    articles: sortedArticles,
    errors: allErrors
  };
}

export function getArticleBySlug(slug: string): { article: Article | null; errors: string[] } {
  const { articles, errors } = getAllArticles();
  const article = articles.find(article => article.slug === slug) || null;
  
  if (!article) {
    errors.push(`Article with slug "${slug}" not found`);
  }
  
  return { article, errors };
}

export function getArticlesByCategory(category: string): { articles: Article[]; errors: string[] } {
  const { articles, errors } = getAllArticles();
  const filteredArticles = articles.filter(article => article.category === category);
  
  return { articles: filteredArticles, errors };
}

export function getArticlesBySubcategory(category: string, subcategory: string): { articles: Article[]; errors: string[] } {
  const { articles, errors } = getAllArticles();
  const filteredArticles = articles.filter(article => 
    article.category === category && article.subcategory === subcategory
  );
  
  return { articles: filteredArticles, errors };
}

export function getFeaturedArticles(limit: number = 3): { articles: Article[]; errors: string[] } {
  const { articles, errors } = getAllArticles();
  const featuredArticles = articles
    .filter(article => article.featured)
    .slice(0, limit);
  
  return { articles: featuredArticles, errors };
}

export function getTrendingArticles(limit: number = 5): { articles: Article[]; errors: string[] } {
  const { articles, errors } = getAllArticles();
  // For now, return recent articles. In a real app, this would be based on analytics
  const trendingArticles = articles.slice(0, limit);
  
  return { articles: trendingArticles, errors };
}

export function getArticlesByAuthor(authorSlug: string): { articles: Article[]; errors: string[] } {
  const { articles, errors } = getAllArticles();
  const filteredArticles = articles.filter(article => article.authorSlug === authorSlug);
  
  return { articles: filteredArticles, errors };
}

// Enhanced author processing with validation
export function getAllAuthors(): { authors: Author[]; errors: string[] } {
  const authors: Author[] = [];
  const allErrors: string[] = [];
  const authorsDir = path.join(contentDirectory, 'authors');
  
  try {
    const files = fs.readdirSync(authorsDir);
    
    files.forEach((file) => {
      if (file.endsWith('.mdx')) {
        const filePath = path.join(authorsDir, file);
        const fileContent = fs.readFileSync(filePath, 'utf8');
        
        try {
          const { data } = matter(fileContent);
          
          // Validate frontmatter
          const validation = validateAuthorFrontmatter(data, filePath);
          if (!validation.isValid) {
            allErrors.push(...validation.errors);
            return;
          }
          
          authors.push(data as Author);
        } catch (error) {
          allErrors.push(`${filePath}: Error parsing author MDX file - ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
      }
    });
  } catch (error) {
    allErrors.push('Authors directory not found');
  }
  
  return { authors, errors: allErrors };
}

export function getAuthorBySlug(slug: string): { author: Author | null; errors: string[] } {
  const { authors, errors } = getAllAuthors();
  const author = authors.find(author => author.slug === slug) || null;
  
  if (!author) {
    errors.push(`Author with slug "${slug}" not found`);
  }
  
  return { author, errors };
}

// Search functionality
export function searchArticles(query: string): { articles: Article[]; errors: string[] } {
  const { articles, errors } = getAllArticles();
  
  if (!query.trim()) {
    return { articles: [], errors: [...errors, 'Search query is empty'] };
  }
  
  const searchTerms = query.toLowerCase().split(' ').filter(term => term.length > 0);
  
  const scoredArticles = articles.map(article => {
    let score = 0;
    const searchableText = [
      article.title,
      article.excerpt,
      article.content,
      article.tags.join(' '),
      article.category,
      article.subcategory || '',
      article.author
    ].join(' ').toLowerCase();
    
    searchTerms.forEach(term => {
      // Title matches get highest score
      if (article.title.toLowerCase().includes(term)) {
        score += 10;
      }
      
      // Excerpt matches
      if (article.excerpt.toLowerCase().includes(term)) {
        score += 5;
      }
      
      // Tag matches
      if (article.tags.some(tag => tag.toLowerCase().includes(term))) {
        score += 3;
      }
      
      // Content matches
      if (article.content.toLowerCase().includes(term)) {
        score += 1;
      }
      
      // Category/subcategory matches
      if (article.category.toLowerCase().includes(term) || 
          (article.subcategory && article.subcategory.toLowerCase().includes(term))) {
        score += 2;
      }
      
      // Author matches
      if (article.author.toLowerCase().includes(term)) {
        score += 2;
      }
    });
    
    return { article, score };
  });
  
  // Filter out articles with no matches and sort by score
  const matchedArticles = scoredArticles
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ article }) => article);
  
  return { articles: matchedArticles, errors };
}

// Content statistics
export function getContentStats(): { 
  totalArticles: number; 
  totalAuthors: number; 
  totalCategories: number;
  errors: string[];
} {
  const { articles: allArticles, errors } = getAllArticles();
  const { authors } = getAllAuthors();
  
  const categories = new Set(allArticles.map(article => article.category));
  
  return {
    totalArticles: allArticles.length,
    totalAuthors: authors.length,
    totalCategories: categories.size,
    errors
  };
}
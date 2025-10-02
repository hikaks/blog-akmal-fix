import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import { Article, Author, Category } from '@/types/content';
import { contentService } from './content-service';

const contentDirectory = path.join(process.cwd(), 'content');

// Legacy functions - use contentService for new development
// These functions maintain backward compatibility

export function getAllArticles(): Article[] {
  const articles: Article[] = [];
  
  function getArticlesFromDirectory(dirPath: string, category: string, subcategory?: string) {
    try {
      const files = fs.readdirSync(dirPath);
      
      files.forEach((file) => {
        if (file.endsWith('.mdx')) {
          const filePath = path.join(dirPath, file);
          const fileContent = fs.readFileSync(filePath, 'utf8');
          const { data, content } = matter(fileContent);
          
          const article: Article = {
            ...data,
            content,
            readingTime: Math.ceil(readingTime(content).minutes),
          } as Article;
          
          articles.push(article);
        }
      });
    } catch (error) {
      console.warn(`Directory not found: ${dirPath}`);
    }
  }
  
  // Recursively get all articles from category directories
  const postsDir = path.join(contentDirectory, 'posts');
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
  
  return articles.sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getArticleBySlug(slug: string): Article | null {
  const articles = getAllArticles();
  return articles.find(article => article.slug === slug) || null;
}

export function getArticlesByCategory(category: string): Article[] {
  const articles = getAllArticles();
  return articles.filter(article => article.category === category);
}

export function getArticlesBySubcategory(category: string, subcategory: string): Article[] {
  const articles = getAllArticles();
  return articles.filter(article => 
    article.category === category && article.subcategory === subcategory
  );
}

export function getFeaturedArticles(limit: number = 3): Article[] {
  const articles = getAllArticles();
  return articles
    .filter(article => article.featured)
    .slice(0, limit);
}

export function getTrendingArticles(limit: number = 5): Article[] {
  const articles = getAllArticles();
  // For now, return recent articles. In a real app, this would be based on analytics
  return articles.slice(0, limit);
}

export function getPostsByAuthor(authorSlug: string): Article[] {
  const articles = getAllArticles();
  return articles.filter(article => article.authorSlug === authorSlug);
}

export function getArticlesByAuthor(authorSlug: string): Article[] {
  const articles = getAllArticles();
  return articles.filter(article => article.authorSlug === authorSlug);
}

export function getAllAuthors(): Author[] {
  const authorsDir = path.join(contentDirectory, 'authors');
  const authors: Author[] = [];
  
  try {
    const files = fs.readdirSync(authorsDir);
    
    files.forEach((file) => {
      if (file.endsWith('.mdx')) {
        const filePath = path.join(authorsDir, file);
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const { data } = matter(fileContent);
        
        authors.push(data as Author);
      }
    });
  } catch (error) {
    console.warn('Authors directory not found');
  }
  
  return authors;
}

export function getAuthorBySlug(slug: string): Author | null {
  const authors = getAllAuthors();
  return authors.find(author => author.slug === slug) || null;
}

export function getAllCategories(): Category[] {
  const categories: Category[] = [];
  const postsDir = path.join(contentDirectory, 'posts');
  
  try {
    const categoryDirs = fs.readdirSync(postsDir);
    
    categoryDirs.forEach((categoryDir) => {
      const categoryPath = path.join(postsDir, categoryDir);
      const stat = fs.statSync(categoryPath);
      
      if (stat.isDirectory()) {
        const subcategories = fs.readdirSync(categoryPath)
          .filter(sub => {
            const subPath = path.join(categoryPath, sub);
            return fs.statSync(subPath).isDirectory();
          })
          .map(sub => ({
            name: sub.split('-').map(word => 
              word.charAt(0).toUpperCase() + word.slice(1)
            ).join(' '),
            slug: sub,
            description: `${sub} articles in ${categoryDir}`,
          }));
        
        categories.push({
          name: categoryDir.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
          ).join(' '),
          slug: categoryDir,
          description: `Articles about ${categoryDir}`,
          subcategories,
        });
      }
    });
  } catch (error) {
    console.warn('Posts directory not found');
  }
  
  return categories;
}

// Enhanced functions using the new content service
export async function getValidatedArticles() {
  return await contentService.getArticles();
}

export async function getValidatedAuthors() {
  return await contentService.getAuthors();
}

export async function getValidatedArticleBySlug(slug: string) {
  return await contentService.getArticleBySlug(slug);
}

export async function getValidatedAuthorBySlug(slug: string) {
  return await contentService.getAuthorBySlug(slug);
}

export async function searchValidatedArticles(query: string) {
  return await contentService.searchArticles(query);
}

export async function getContentValidationReport() {
  return await contentService.processAllContent();
}
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import { Article, Author } from '@/types/content';
import { validateArticle, validateAuthor, ValidationResult, createValidationSummary } from './validation';

const contentDirectory = path.join(process.cwd(), 'content');

export interface ContentProcessingResult {
  articles: Article[];
  authors: Author[];
  validationResults: {
    articles: ValidationResult[];
    authors: ValidationResult[];
  };
  summary: {
    articles: ReturnType<typeof createValidationSummary>;
    authors: ReturnType<typeof createValidationSummary>;
    overall: string;
  };
  errors: string[];
}

export class ContentService {
  private static instance: ContentService;
  private cache: ContentProcessingResult | null = null;
  private lastCacheTime: number = 0;
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  static getInstance(): ContentService {
    if (!ContentService.instance) {
      ContentService.instance = new ContentService();
    }
    return ContentService.instance;
  }

  async processAllContent(forceRefresh: boolean = false): Promise<ContentProcessingResult> {
    const now = Date.now();
    
    // Return cached result if still valid
    if (!forceRefresh && this.cache && (now - this.lastCacheTime) < this.CACHE_DURATION) {
      return this.cache;
    }

    const result: ContentProcessingResult = {
      articles: [],
      authors: [],
      validationResults: {
        articles: [],
        authors: []
      },
      summary: {
        articles: { totalFiles: 0, validFiles: 0, invalidFiles: 0, totalErrors: 0, totalWarnings: 0, summary: '' },
        authors: { totalFiles: 0, validFiles: 0, invalidFiles: 0, totalErrors: 0, totalWarnings: 0, summary: '' },
        overall: ''
      },
      errors: []
    };

    // Process articles
    const articleResult = await this.processArticles();
    result.articles = articleResult.articles;
    result.validationResults.articles = articleResult.validationResults;
    result.errors.push(...articleResult.errors);

    // Process authors
    const authorResult = await this.processAuthors();
    result.authors = authorResult.authors;
    result.validationResults.authors = authorResult.validationResults;
    result.errors.push(...authorResult.errors);

    // Create summaries
    result.summary.articles = createValidationSummary(result.validationResults.articles);
    result.summary.authors = createValidationSummary(result.validationResults.authors);
    result.summary.overall = this.createOverallSummary(result.summary);

    // Cache the result
    this.cache = result;
    this.lastCacheTime = now;

    return result;
  }

  private async processArticles(): Promise<{
    articles: Article[];
    validationResults: ValidationResult[];
    errors: string[];
  }> {
    const articles: Article[] = [];
    const validationResults: ValidationResult[] = [];
    const errors: string[] = [];

    const postsDir = path.join(contentDirectory, 'posts');
    
    if (!fs.existsSync(postsDir)) {
      errors.push('Posts directory not found');
      return { articles, validationResults, errors };
    }

    try {
      const categories = fs.readdirSync(postsDir);
      
      for (const category of categories) {
        const categoryPath = path.join(postsDir, category);
        const stat = fs.statSync(categoryPath);
        
        if (stat.isDirectory()) {
          await this.processCategoryDirectory(categoryPath, category, articles, validationResults, errors);
        }
      }
    } catch (error) {
      errors.push(`Error reading posts directory: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    // Sort articles by publication date (newest first)
    articles.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

    return { articles, validationResults, errors };
  }

  private async processCategoryDirectory(
    categoryPath: string,
    category: string,
    articles: Article[],
    validationResults: ValidationResult[],
    errors: string[]
  ): Promise<void> {
    try {
      const items = fs.readdirSync(categoryPath);
      
      for (const item of items) {
        const itemPath = path.join(categoryPath, item);
        const stat = fs.statSync(itemPath);
        
        if (stat.isDirectory()) {
          // Process subcategory
          await this.processSubcategoryDirectory(itemPath, category, item, articles, validationResults, errors);
        } else if (item.endsWith('.mdx')) {
          // Process article directly in category
          await this.processArticleFile(itemPath, category, undefined, articles, validationResults, errors);
        }
      }
    } catch (error) {
      errors.push(`Error processing category ${category}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private async processSubcategoryDirectory(
    subcategoryPath: string,
    category: string,
    subcategory: string,
    articles: Article[],
    validationResults: ValidationResult[],
    errors: string[]
  ): Promise<void> {
    try {
      const files = fs.readdirSync(subcategoryPath);
      
      for (const file of files) {
        if (file.endsWith('.mdx')) {
          const filePath = path.join(subcategoryPath, file);
          await this.processArticleFile(filePath, category, subcategory, articles, validationResults, errors);
        }
      }
    } catch (error) {
      errors.push(`Error processing subcategory ${subcategory}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private async processArticleFile(
    filePath: string,
    category: string,
    subcategory: string | undefined,
    articles: Article[],
    validationResults: ValidationResult[],
    errors: string[]
  ): Promise<void> {
    try {
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const { data, content } = matter(fileContent);
      
      // Validate frontmatter
      const validation = validateArticle(data, filePath);
      validationResults.push(validation);
      
      if (!validation.isValid) {
        errors.push(`${filePath}: Validation failed with ${validation.errors.length} errors`);
        return;
      }
      
      // Calculate reading time if not provided
      const calculatedReadingTime = Math.ceil(readingTime(content).minutes);
      
      const article: Article = {
        ...data,
        content,
        readingTime: data.readingTime || calculatedReadingTime,
        category,
        subcategory: subcategory || data.subcategory,
      } as Article;
      
      articles.push(article);
      
    } catch (error) {
      const errorMsg = `${filePath}: Error processing MDX file - ${error instanceof Error ? error.message : 'Unknown error'}`;
      errors.push(errorMsg);
      
      // Add failed validation result
      validationResults.push({
        isValid: false,
        errors: [{ field: 'file', message: errorMsg, severity: 'error' }],
        warnings: []
      });
    }
  }

  private async processAuthors(): Promise<{
    authors: Author[];
    validationResults: ValidationResult[];
    errors: string[];
  }> {
    const authors: Author[] = [];
    const validationResults: ValidationResult[] = [];
    const errors: string[] = [];

    const authorsDir = path.join(contentDirectory, 'authors');
    
    if (!fs.existsSync(authorsDir)) {
      errors.push('Authors directory not found');
      return { authors, validationResults, errors };
    }

    try {
      const files = fs.readdirSync(authorsDir);
      
      for (const file of files) {
        if (file.endsWith('.mdx')) {
          const filePath = path.join(authorsDir, file);
          await this.processAuthorFile(filePath, authors, validationResults, errors);
        }
      }
    } catch (error) {
      errors.push(`Error reading authors directory: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    return { authors, validationResults, errors };
  }

  private async processAuthorFile(
    filePath: string,
    authors: Author[],
    validationResults: ValidationResult[],
    errors: string[]
  ): Promise<void> {
    try {
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const { data } = matter(fileContent);
      
      // Validate frontmatter
      const validation = validateAuthor(data, filePath);
      validationResults.push(validation);
      
      if (!validation.isValid) {
        errors.push(`${filePath}: Validation failed with ${validation.errors.length} errors`);
        return;
      }
      
      authors.push(data as Author);
      
    } catch (error) {
      const errorMsg = `${filePath}: Error processing author MDX file - ${error instanceof Error ? error.message : 'Unknown error'}`;
      errors.push(errorMsg);
      
      // Add failed validation result
      validationResults.push({
        isValid: false,
        errors: [{ field: 'file', message: errorMsg, severity: 'error' }],
        warnings: []
      });
    }
  }

  private createOverallSummary(summary: ContentProcessingResult['summary']): string {
    const totalFiles = summary.articles.totalFiles + summary.authors.totalFiles;
    const totalErrors = summary.articles.totalErrors + summary.authors.totalErrors;
    const totalWarnings = summary.articles.totalWarnings + summary.authors.totalWarnings;
    
    let overall = `Content validation complete: ${totalFiles} files processed`;
    
    if (totalErrors > 0) {
      overall += `, ${totalErrors} errors found`;
    }
    
    if (totalWarnings > 0) {
      overall += `, ${totalWarnings} warnings`;
    }
    
    if (totalErrors === 0 && totalWarnings === 0) {
      overall += ' - All files valid!';
    }
    
    return overall;
  }

  // Convenience methods for getting processed content
  async getArticles(forceRefresh: boolean = false): Promise<Article[]> {
    const result = await this.processAllContent(forceRefresh);
    return result.articles;
  }

  async getAuthors(forceRefresh: boolean = false): Promise<Author[]> {
    const result = await this.processAllContent(forceRefresh);
    return result.authors;
  }

  async getArticleBySlug(slug: string, forceRefresh: boolean = false): Promise<Article | null> {
    const articles = await this.getArticles(forceRefresh);
    return articles.find(article => article.slug === slug) || null;
  }

  async getAuthorBySlug(slug: string, forceRefresh: boolean = false): Promise<Author | null> {
    const authors = await this.getAuthors(forceRefresh);
    return authors.find(author => author.slug === slug) || null;
  }

  async getArticlesByCategory(category: string, forceRefresh: boolean = false): Promise<Article[]> {
    const articles = await this.getArticles(forceRefresh);
    return articles.filter(article => article.category === category);
  }

  async getArticlesByAuthor(authorSlug: string, forceRefresh: boolean = false): Promise<Article[]> {
    const articles = await this.getArticles(forceRefresh);
    return articles.filter(article => article.authorSlug === authorSlug);
  }

  async getFeaturedArticles(limit: number = 3, forceRefresh: boolean = false): Promise<Article[]> {
    const articles = await this.getArticles(forceRefresh);
    return articles
      .filter(article => article.featured)
      .slice(0, limit);
  }

  async getTrendingArticles(limit: number = 5, forceRefresh: boolean = false): Promise<Article[]> {
    const articles = await this.getArticles(forceRefresh);
    return articles.slice(0, limit);
  }

  // Search functionality
  async searchArticles(query: string, forceRefresh: boolean = false): Promise<Article[]> {
    const articles = await this.getArticles(forceRefresh);
    
    if (!query.trim()) {
      return [];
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
    return scoredArticles
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .map(({ article }) => article);
  }

  // Clear cache
  clearCache(): void {
    this.cache = null;
    this.lastCacheTime = 0;
  }
}

// Export singleton instance
export const contentService = ContentService.getInstance();
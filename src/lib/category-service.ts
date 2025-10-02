import fs from 'fs';
import path from 'path';
import { Category } from '@/types/content';

const contentDirectory = path.join(process.cwd(), 'content');

interface DynamicCategory {
  name: string;
  slug: string;
  href: string;
  subcategories: {
    name: string;
    slug: string;
    href: string;
    articleCount?: number;
  }[];
  articleCount?: number;
}

export class CategoryService {
  private static instance: CategoryService;
  private cache: Category[] | null = null;
  private lastCacheTime: number = 0;
  private readonly CACHE_DURATION = 2 * 60 * 1000; // 2 minutes for frequent updates

  static getInstance(): CategoryService {
    if (!CategoryService.instance) {
      CategoryService.instance = new CategoryService();
    }
    return CategoryService.instance;
  }

  async getCategories(): Promise<Category[]> {
    const now = Date.now();

    // Return cached result if still valid
    if (this.cache && (now - this.lastCacheTime) < this.CACHE_DURATION) {
      return this.cache;
    }

    try {
      const categories = await this.extractCategoriesFromFiles();
      this.cache = categories;
      this.lastCacheTime = now;
      return categories;
    } catch (error) {
      console.error('Error loading categories:', error);
      // Fallback to static categories if there's an error
      return this.getStaticCategories();
    }
  }

  private async extractCategoriesFromFiles(): Promise<Category[]> {
    const categories: Category[] = [];
    const postsDir = path.join(contentDirectory, 'posts');

    if (!fs.existsSync(postsDir)) {
      console.warn('Posts directory not found:', postsDir);
      return this.getStaticCategories();
    }

    try {
      const categoryDirs = fs.readdirSync(postsDir);

      for (const categoryDir of categoryDirs) {
        const categoryPath = path.join(postsDir, categoryDir);
        const stat = fs.statSync(categoryPath);

        if (stat.isDirectory()) {
          const category = await this.processCategory(categoryDir, categoryPath);
          if (category) {
            categories.push(category);
          }
        }
      }
    } catch (error) {
      console.error('Error reading category directories:', error);
    }

    return categories.sort((a, b) => a.name.localeCompare(b.name));
  }

  private async processCategory(categorySlug: string, categoryPath: string): Promise<Category | null> {
    try {
      const subcategories = [];
      let articleCount = 0;

      // Get subcategories
      const items = fs.readdirSync(categoryPath);

      for (const item of items) {
        const itemPath = path.join(categoryPath, item);
        const itemStat = fs.statSync(itemPath);

        if (itemStat.isDirectory()) {
          // It's a subcategory directory
          const subcategory = await this.processSubcategory(item, categorySlug, itemPath);
          if (subcategory) {
            subcategories.push(subcategory);
            articleCount += subcategory.articleCount || 0;
          }
        } else if (item.endsWith('.mdx')) {
          // Direct articles in category (no subcategory)
          articleCount++;
        }
      }

      // Format category name (convert slug to title case)
      const name = this.formatSlugToTitle(categorySlug);

      return {
        name,
        slug: categorySlug,
        href: `/category/${categorySlug}`,
        subcategories,
        articleCount
      };
    } catch (error) {
      console.error(`Error processing category ${categorySlug}:`, error);
      return null;
    }
  }

  private async processSubcategory(subcategoryName: string, categorySlug: string, subcategoryPath: string): Promise<Category['subcategories'][0] | null> {
    try {
      let articleCount = 0;

      // Count MDX files in subcategory
      const files = fs.readdirSync(subcategoryPath);
      for (const file of files) {
        if (file.endsWith('.mdx')) {
          articleCount++;
        }
      }

      // Format subcategory name
      const name = this.formatSlugToTitle(subcategoryName);

      return {
        name,
        slug: subcategoryName,
        href: `/category/${categorySlug}/${subcategoryName}`,
        articleCount
      };
    } catch (error) {
      console.error(`Error processing subcategory ${subcategoryName}:`, error);
      return null;
    }
  }

  private formatSlugToTitle(slug: string): string {
    return slug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  private getStaticCategories(): Category[] {
    // Fallback static categories
    return [
      {
        name: 'Politics',
        slug: 'politics',
        href: '/category/politics',
        subcategories: [
          { name: 'US Politics', slug: 'us-politics', href: '/category/politics/us-politics', articleCount: 0 },
          { name: 'World Politics', slug: 'world-politics', href: '/category/politics/world-politics', articleCount: 0 },
          { name: 'Elections', slug: 'elections', href: '/category/politics/elections', articleCount: 0 },
          { name: 'Policy', slug: 'policy', href: '/category/politics/policy', articleCount: 0 },
          { name: 'Democracy', slug: 'democracy', href: '/category/politics/democracy', articleCount: 0 },
          { name: 'Government', slug: 'government', href: '/category/politics/government', articleCount: 0 },
        ],
        articleCount: 0
      },
      // ... (add other categories as fallback)
    ];
  }

  // Force refresh cache
  async refreshCategories(): Promise<Category[]> {
    this.cache = null;
    this.lastCacheTime = 0;
    return this.getCategories();
  }

  // Get single category by slug
  async getCategoryBySlug(slug: string): Promise<Category | null> {
    const categories = await this.getCategories();
    return categories.find(cat => cat.slug === slug) || null;
  }

  // Get subcategories for a category
  async getSubcategories(categorySlug: string): Promise<Category['subcategories']> {
    const category = await this.getCategoryBySlug(categorySlug);
    return category?.subcategories || [];
  }

  // Check if category has content
  async hasContent(categorySlug: string): Promise<boolean> {
    const category = await this.getCategoryBySlug(categorySlug);
    return (category?.articleCount || 0) > 0;
  }

  // Get article count for a category
  async getArticleCount(categorySlug: string, subcategorySlug?: string): Promise<number> {
    if (subcategorySlug) {
      const subcategories = await this.getSubcategories(categorySlug);
      const subcategory = subcategories.find(sub => sub.slug === subcategorySlug);
      return subcategory?.articleCount || 0;
    }

    const category = await this.getCategoryBySlug(categorySlug);
    return category?.articleCount || 0;
  }
}

export const categoryService = CategoryService.getInstance();
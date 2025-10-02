import { Category } from '@/types/content';

interface ClientCategoryService {
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | null>;
  getSubcategories(categorySlug: string): Promise<Category['subcategories']>;
  hasContent(categorySlug: string): Promise<boolean>;
  getArticleCount(categorySlug: string, subcategorySlug?: string): Promise<number>;
}

export const clientCategoryService: ClientCategoryService = {
  async getCategories(): Promise<Category[]> {
    try {
      const response = await fetch('/api/categories');
      if (!response.ok) {
        throw new Error('Failed to fetch categories');
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  },

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    const categories = await this.getCategories();
    return categories.find(cat => cat.slug === slug) || null;
  },

  async getSubcategories(categorySlug: string): Promise<Category['subcategories']> {
    const category = await this.getCategoryBySlug(categorySlug);
    return category?.subcategories || [];
  },

  async hasContent(categorySlug: string): Promise<boolean> {
    const category = await this.getCategoryBySlug(categorySlug);
    return (category?.articleCount || 0) > 0;
  },

  async getArticleCount(categorySlug: string, subcategorySlug?: string): Promise<number> {
    if (subcategorySlug) {
      const subcategories = await this.getSubcategories(categorySlug);
      const subcategory = subcategories.find(sub => sub.slug === subcategorySlug);
      return subcategory?.articleCount || 0;
    }

    const category = await this.getCategoryBySlug(categorySlug);
    return category?.articleCount || 0;
  }
};
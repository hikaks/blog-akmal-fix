export interface Author {
  name: string;
  slug: string;
  bio: string;
  role: string;
  avatar?: string;
  email?: string;
  twitter?: string;
  linkedin?: string;
  website?: string;
  location?: string;
  joinedDate: string;
  verified?: boolean;
  social?: {
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
}

export interface Category {
  name: string;
  slug: string;
  description?: string;
  href?: string;
  articleCount?: number;
  subcategories?: Subcategory[];
}

export interface Subcategory {
  name: string;
  slug: string;
  description?: string;
  href?: string;
  articleCount?: number;
}

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  authorSlug: string;
  category: string;
  subcategory?: string;
  publishedAt: string;
  updatedAt?: string;
  featured?: boolean;
  image?: string;
  readingTime: number;
  tags: string[];
  seo?: {
    description?: string;
    keywords?: string;
  };
}

export interface Article extends ArticleFrontmatter {
  content: string;
}

export interface Post extends ArticleFrontmatter {
  content: string;
}

export interface SearchResult {
  article: Article;
  score: number;
}

export interface NewsletterData {
  email: string;
  name?: string;
  preferences?: string[];
}
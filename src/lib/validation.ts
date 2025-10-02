import { ArticleFrontmatter, Author } from '@/types/content';

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

export interface ValidationError {
  field: string;
  message: string;
  severity: 'error';
}

export interface ValidationWarning {
  field: string;
  message: string;
  severity: 'warning';
}

// Article validation
export function validateArticle(data: any, filePath: string): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];
  
  // Required fields validation
  const requiredFields: Record<string, string> = {
    title: 'Article title is required',
    slug: 'Article slug is required',
    excerpt: 'Article excerpt is required',
    author: 'Author name is required',
    authorSlug: 'Author slug is required',
    category: 'Category is required',
    publishedAt: 'Publication date is required',
    tags: 'Tags array is required'
  };
  
  Object.entries(requiredFields).forEach(([field, message]) => {
    if (!data[field]) {
      errors.push({ field, message, severity: 'error' });
    }
  });
  
  // Title validation
  if (data.title) {
    if (typeof data.title !== 'string') {
      errors.push({ field: 'title', message: 'Title must be a string', severity: 'error' });
    } else if (data.title.length < 10) {
      warnings.push({ field: 'title', message: 'Title should be at least 10 characters long', severity: 'warning' });
    } else if (data.title.length > 200) {
      errors.push({ field: 'title', message: 'Title should not exceed 200 characters', severity: 'error' });
    }
  }
  
  // Slug validation
  if (data.slug) {
    if (typeof data.slug !== 'string') {
      errors.push({ field: 'slug', message: 'Slug must be a string', severity: 'error' });
    } else if (!/^[a-z0-9-]+$/.test(data.slug)) {
      errors.push({ field: 'slug', message: 'Slug must contain only lowercase letters, numbers, and hyphens', severity: 'error' });
    } else if (data.slug.length < 3) {
      errors.push({ field: 'slug', message: 'Slug should be at least 3 characters long', severity: 'error' });
    } else if (data.slug.length > 100) {
      errors.push({ field: 'slug', message: 'Slug should not exceed 100 characters', severity: 'error' });
    }
  }
  
  // Excerpt validation
  if (data.excerpt) {
    if (typeof data.excerpt !== 'string') {
      errors.push({ field: 'excerpt', message: 'Excerpt must be a string', severity: 'error' });
    } else if (data.excerpt.length < 50) {
      warnings.push({ field: 'excerpt', message: 'Excerpt should be at least 50 characters long', severity: 'warning' });
    } else if (data.excerpt.length > 300) {
      errors.push({ field: 'excerpt', message: 'Excerpt should not exceed 300 characters', severity: 'error' });
    }
  }
  
  // Author validation
  if (data.author && typeof data.author !== 'string') {
    errors.push({ field: 'author', message: 'Author must be a string', severity: 'error' });
  }
  
  if (data.authorSlug && typeof data.authorSlug !== 'string') {
    errors.push({ field: 'authorSlug', message: 'Author slug must be a string', severity: 'error' });
  }
  
  // Category validation
  if (data.category) {
    if (typeof data.category !== 'string') {
      errors.push({ field: 'category', message: 'Category must be a string', severity: 'error' });
    } else if (!/^[A-Za-z\s-]+$/.test(data.category)) {
      errors.push({ field: 'category', message: 'Category must contain only letters, spaces, and hyphens', severity: 'error' });
    }
  }
  
  // Subcategory validation
  if (data.subcategory && typeof data.subcategory !== 'string') {
    errors.push({ field: 'subcategory', message: 'Subcategory must be a string', severity: 'error' });
  }
  
  // Date validation
  if (data.publishedAt) {
    const pubDate = new Date(data.publishedAt);
    if (isNaN(pubDate.getTime())) {
      errors.push({ field: 'publishedAt', message: 'Invalid publication date format', severity: 'error' });
    } else if (pubDate > new Date()) {
      warnings.push({ field: 'publishedAt', message: 'Publication date is in the future', severity: 'warning' });
    }
  }
  
  if (data.updatedAt) {
    const updDate = new Date(data.updatedAt);
    if (isNaN(updDate.getTime())) {
      errors.push({ field: 'updatedAt', message: 'Invalid update date format', severity: 'error' });
    } else if (data.publishedAt) {
      const pubDate = new Date(data.publishedAt);
      if (updDate < pubDate) {
        warnings.push({ field: 'updatedAt', message: 'Update date is before publication date', severity: 'warning' });
      }
    }
  }
  
  // Reading time validation
  if (data.readingTime !== undefined) {
    if (typeof data.readingTime !== 'number') {
      errors.push({ field: 'readingTime', message: 'Reading time must be a number', severity: 'error' });
    } else if (data.readingTime < 0) {
      errors.push({ field: 'readingTime', message: 'Reading time cannot be negative', severity: 'error' });
    } else if (data.readingTime > 60) {
      warnings.push({ field: 'readingTime', message: 'Reading time exceeds 60 minutes', severity: 'warning' });
    }
  }
  
  // Tags validation
  if (data.tags) {
    if (!Array.isArray(data.tags)) {
      errors.push({ field: 'tags', message: 'Tags must be an array', severity: 'error' });
    } else {
      if (data.tags.length === 0) {
        warnings.push({ field: 'tags', message: 'Consider adding at least one tag', severity: 'warning' });
      } else if (data.tags.length > 10) {
        warnings.push({ field: 'tags', message: 'Too many tags (consider using 5-7 relevant tags)', severity: 'warning' });
      }
      
      data.tags.forEach((tag: any, index: number) => {
        if (typeof tag !== 'string') {
          errors.push({ field: `tags[${index}]`, message: 'Each tag must be a string', severity: 'error' });
        } else if (tag.length < 2) {
          warnings.push({ field: `tags[${index}]`, message: 'Tag should be at least 2 characters long', severity: 'warning' });
        } else if (tag.length > 30) {
          errors.push({ field: `tags[${index}]`, message: 'Tag should not exceed 30 characters', severity: 'error' });
        }
      });
    }
  }
  
  // Featured validation
  if (data.featured !== undefined && typeof data.featured !== 'boolean') {
    errors.push({ field: 'featured', message: 'Featured must be a boolean', severity: 'error' });
  }
  
  // Image validation
  if (data.image && typeof data.image !== 'string') {
    errors.push({ field: 'image', message: 'Image path must be a string', severity: 'error' });
  }
  
  // SEO validation
  if (data.seo) {
    if (typeof data.seo !== 'object' || Array.isArray(data.seo)) {
      errors.push({ field: 'seo', message: 'SEO metadata must be an object', severity: 'error' });
    } else {
      if (data.seo.description && typeof data.seo.description !== 'string') {
        errors.push({ field: 'seo.description', message: 'SEO description must be a string', severity: 'error' });
      } else if (data.seo.description && data.seo.description.length > 160) {
        warnings.push({ field: 'seo.description', message: 'SEO description should not exceed 160 characters', severity: 'warning' });
      }
      
      if (data.seo.keywords && typeof data.seo.keywords !== 'string') {
        errors.push({ field: 'seo.keywords', message: 'SEO keywords must be a string', severity: 'error' });
      }
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}

// Author validation
export function validateAuthor(data: any, filePath: string): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];
  
  // Required fields validation
  const requiredFields: Record<string, string> = {
    name: 'Author name is required',
    slug: 'Author slug is required',
    bio: 'Author bio is required'
  };
  
  Object.entries(requiredFields).forEach(([field, message]) => {
    if (!data[field]) {
      errors.push({ field, message, severity: 'error' });
    }
  });
  
  // Name validation
  if (data.name) {
    if (typeof data.name !== 'string') {
      errors.push({ field: 'name', message: 'Name must be a string', severity: 'error' });
    } else if (data.name.length < 2) {
      errors.push({ field: 'name', message: 'Name should be at least 2 characters long', severity: 'error' });
    } else if (data.name.length > 100) {
      errors.push({ field: 'name', message: 'Name should not exceed 100 characters', severity: 'error' });
    }
  }
  
  // Slug validation
  if (data.slug) {
    if (typeof data.slug !== 'string') {
      errors.push({ field: 'slug', message: 'Slug must be a string', severity: 'error' });
    } else if (!/^[a-z0-9-]+$/.test(data.slug)) {
      errors.push({ field: 'slug', message: 'Slug must contain only lowercase letters, numbers, and hyphens', severity: 'error' });
    } else if (data.slug.length < 2) {
      errors.push({ field: 'slug', message: 'Slug should be at least 2 characters long', severity: 'error' });
    } else if (data.slug.length > 50) {
      errors.push({ field: 'slug', message: 'Slug should not exceed 50 characters', severity: 'error' });
    }
  }
  
  // Bio validation
  if (data.bio) {
    if (typeof data.bio !== 'string') {
      errors.push({ field: 'bio', message: 'Bio must be a string', severity: 'error' });
    } else if (data.bio.length < 50) {
      warnings.push({ field: 'bio', message: 'Bio should be at least 50 characters long', severity: 'warning' });
    } else if (data.bio.length > 500) {
      warnings.push({ field: 'bio', message: 'Bio should not exceed 500 characters for better readability', severity: 'warning' });
    }
  }
  
  // Avatar validation
  if (data.avatar && typeof data.avatar !== 'string') {
    errors.push({ field: 'avatar', message: 'Avatar path must be a string', severity: 'error' });
  }
  
  // Social links validation
  if (data.social) {
    if (typeof data.social !== 'object' || Array.isArray(data.social)) {
      errors.push({ field: 'social', message: 'Social links must be an object', severity: 'error' });
    } else {
      const socialFields = ['twitter', 'linkedin', 'website'];
      
      socialFields.forEach(field => {
        if (data.social[field] && typeof data.social[field] !== 'string') {
          errors.push({ field: `social.${field}`, message: `${field} link must be a string`, severity: 'error' });
        } else if (data.social[field] && !isValidUrl(data.social[field])) {
          errors.push({ field: `social.${field}`, message: `Invalid ${field} URL format`, severity: 'error' });
        }
      });
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}

// URL validation helper
function isValidUrl(string: string): boolean {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}

// Content validation summary
export function createValidationSummary(results: ValidationResult[]): {
  totalFiles: number;
  validFiles: number;
  invalidFiles: number;
  totalErrors: number;
  totalWarnings: number;
  summary: string;
} {
  const totalFiles = results.length;
  const validFiles = results.filter(r => r.isValid).length;
  const invalidFiles = totalFiles - validFiles;
  const totalErrors = results.reduce((sum, r) => sum + r.errors.length, 0);
  const totalWarnings = results.reduce((sum, r) => sum + r.warnings.length, 0);
  
  let summary = `Validated ${totalFiles} files: `;
  summary += `${validFiles} valid, ${invalidFiles} invalid`;
  
  if (totalErrors > 0) {
    summary += `, ${totalErrors} errors`;
  }
  
  if (totalWarnings > 0) {
    summary += `, ${totalWarnings} warnings`;
  }
  
  return {
    totalFiles,
    validFiles,
    invalidFiles,
    totalErrors,
    totalWarnings,
    summary
  };
}
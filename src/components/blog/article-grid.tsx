'use client';

import { ArticleCard } from './ArticleCard';
import { cn } from '@/lib/utils';
import { Article } from '@/types/content';
import { useEffect } from 'react';

interface ArticleGridProps {
  articles: Article[];
  columns?: 1 | 2 | 3 | 4;
  variant?: 'default' | 'compact' | 'horizontal';
  showAuthor?: boolean;
  showCategory?: boolean;
  showReadingTime?: boolean;
  className?: string;
}

export function ArticleGrid({
  articles,
  columns = 3,
  variant = 'default',
  showAuthor = true,
  showCategory = true,
  showReadingTime = true,
  className
}: ArticleGridProps) {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  };

  // Add staggered animation styles
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const style = document.createElement('style');
      style.textContent = `
        .animation-delay-0 { animation-delay: 0ms; }
        .animation-delay-100 { animation-delay: 100ms; }
        .animation-delay-200 { animation-delay: 200ms; }
        .animation-delay-300 { animation-delay: 300ms; }
        .animation-delay-400 { animation-delay: 400ms; }
        .animation-delay-500 { animation-delay: 500ms; }
        .animation-delay-600 { animation-delay: 600ms; }
        .animation-delay-700 { animation-delay: 700ms; }
        .animation-delay-800 { animation-delay: 800ms; }
        .animation-delay-900 { animation-delay: 900ms; }
      `;
      document.head.appendChild(style);
      
      return () => {
        document.head.removeChild(style);
      };
    }
  }, []);

  if (articles.length === 0) {
    return (
      <div className={cn('text-center py-12', className)}>
        <p className="text-muted-foreground">No articles found.</p>
      </div>
    );
  }

  return (
    <div className={cn(
      'grid gap-6',
      variant === 'category' && 'gap-4',
      gridClasses[columns],
      className
    )}>
      {articles.map((article, index) => (
        <ArticleCard
          key={article.slug}
          article={article}
          variant={variant}
          showAuthor={showAuthor}
          showCategory={showCategory}
          showReadingTime={showReadingTime}
          className={cn(
            'animate-in fade-in slide-in-from-bottom-4',
            `animation-delay-${index * 100}`
          )}
        />
      ))}
    </div>
  );
}
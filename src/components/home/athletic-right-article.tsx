'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Article } from '@/types/content';

interface AthleticRightArticleProps {
  article: Article;
  index: number;
  className?: string;
}

/**
 * AthleticRightArticle - Compact sidebar article for right column
 * No image, just title + reading time, more compact than left column
 */
export function AthleticRightArticle({ article, index, className }: AthleticRightArticleProps) {
  const formatDate = (date: string) => {
    const articleDate = new Date(date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (articleDate.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (articleDate.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      const daysDiff = Math.floor((today.getTime() - articleDate.getTime()) / (1000 * 60 * 60 * 24));
      return `${daysDiff} days ago`;
    }
  };

  const readingTime = Math.ceil(article.content.split(' ').length / 200);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        'py-3 border-b border-border/30 last:border-b-0 group cursor-pointer',
        className
      )}
    >
      <div className="space-y-1">
        <h3 className="font-serif text-sm font-bold leading-tight text-foreground group-hover:text-primary transition-colors line-clamp-2">
          {article.title}
        </h3>
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-wide">
          <span>{article.subcategory || article.category}</span>
          <span>•</span>
          <span>{readingTime} min</span>
        </div>
      </div>
    </motion.div>
  );
}

export default AthleticRightArticle;
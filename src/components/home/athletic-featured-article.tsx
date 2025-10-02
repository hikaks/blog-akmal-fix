'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Article } from '@/types/content';

interface AthleticFeaturedArticleProps {
  article: Article;
  className?: string;
}

/**
 * AthleticFeaturedArticle - Large featured article for middle column
 * Hero image, title, description, reading time, and image caption
 */
export function AthleticFeaturedArticle({ article, className }: AthleticFeaturedArticleProps) {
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
      transition={{ duration: 0.6 }}
      className={cn('group cursor-pointer', className)}
    >
      {/* Hero Image */}
      <div className="relative mb-4 overflow-hidden rounded-lg">
        <Image
          src={article.image || '/placeholder-news.jpg'}
          alt={article.title}
          width={600}
          height={400}
          className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Image Caption */}
        {article.imageCaption && (
          <div className="absolute bottom-2 left-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
            <span className="italic">{article.imageCaption}</span>
          </div>
        )}
      </div>

      {/* Article Content */}
      <div className="space-y-3">
        <h2 className="font-serif text-2xl md:text-3xl font-bold leading-tight text-foreground group-hover:text-primary transition-colors">
          {article.title}
        </h2>
        
        {article.excerpt && (
          <p className="text-base text-muted-foreground leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>
        )}
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{article.author}</span>
          <span>•</span>
          <span>{article.subcategory || article.category}</span>
          <span>•</span>
          <span className="uppercase tracking-wide">{readingTime} min read</span>
        </div>
      </div>
    </motion.div>
  );
}

export default AthleticFeaturedArticle;
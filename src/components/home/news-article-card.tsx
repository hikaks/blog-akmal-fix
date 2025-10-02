'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Article } from '@/types/content';

interface NewsArticleCardProps {
  article: Article;
  featured?: boolean;
  index?: number;
  className?: string;
}

/**
 * NewsArticleCard - New York Times style news article
 * Typography-first design with minimal visual elements
 * Only featured article has image, others are text-only
 */
export function NewsArticleCard({
  article,
  featured = false,
  index = 0,
  className
}: NewsArticleCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className={cn(
        'group border-b border-border/30 hover:bg-muted/20 transition-colors duration-200',
        featured && 'border-b-2 border-primary/30',
        className
      )}
    >
      <Link href={`/post/${article.slug}`} className="block py-4 px-4">
        {/* Featured Article with Image */}
        {featured && article.image ? (
          <div className="space-y-4">
            {/* Large Featured Image */}
            <div className="relative h-64 md:h-80 overflow-hidden rounded-sm">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              {/* Overlay Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                {/* Category Label */}
                <div className="mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-white/90">
                    {article.category || 'NEWS'}
                  </span>
                  {article.subcategory && (
                    <span className="text-xs uppercase tracking-wider text-white/70 ml-2">
                      {article.subcategory}
                    </span>
                  )}
                </div>

                {/* Featured Headline */}
                <h2 className="font-serif text-2xl md:text-3xl font-bold leading-tight mb-3 group-hover:text-blue-300 transition-colors duration-200">
                  {article.title}
                </h2>

                {/* Featured Excerpt */}
                {article.excerpt && (
                  <p className="text-white/90 text-base leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                )}

                {/* Featured Metadata */}
                <div className="flex items-center justify-between text-sm text-white/80">
                  <span className="font-medium">By {article.author || 'Staff Writer'}</span>
                  <span>{formatDate(article.publishedAt)}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Text-Only Article - NYT Style */
          <div className="space-y-2">
            {/* Category and Time */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {article.category || 'NEWS'}
                </span>
                {article.subcategory && (
                  <span className="text-xs uppercase tracking-wider text-muted-foreground/70">
                    {article.subcategory}
                  </span>
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                {formatDate(article.publishedAt)}
              </span>
            </div>

            {/* Headline */}
            <h3 className={cn(
              'font-serif leading-tight group-hover:text-primary transition-colors duration-200',
              featured ? 'text-xl md:text-2xl font-bold' : 'text-lg md:text-xl font-semibold'
            )}>
              {article.title}
            </h3>

            {/* Brief Summary for non-featured */}
            {!featured && article.excerpt && (
              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                {article.excerpt}
              </p>
            )}

            {/* Byline and Read Time */}
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>By {article.author || 'Staff Writer'}</span>
              <span>{article.readingTime || 3} min read</span>
            </div>
          </div>
        )}
      </Link>
    </motion.div>
  );
}

export default NewsArticleCard;
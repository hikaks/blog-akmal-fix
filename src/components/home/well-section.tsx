'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import {
  useScrollAnimation,
  fadeInUpVariants,
  StaggeredContainer,
  StaggeredItem
} from '@/lib/animations';
import { Article } from '@/types/content';

// Extended interface for Well section with source field
interface WellArticle extends Article {
  source?: string;
}

interface WellSectionProps {
  articles: Article[];
  className?: string;
}

/**
 * WellItem - Compact grid item component like Instagram
 * Minimal design with title, category, and read time only
 */
function WellItem({ article, index }: { article: WellArticle; index: number }) {
  return (
    <StaggeredItem key={article.slug} delay={index * 0.05}>
      <motion.div
        variants={fadeInUpVariants}
        className="group cursor-pointer"
      >
        <Link href={`/post/${article.slug}`} className="block">
          {/* Compact Grid Item - Instagram style */}
          <div className="space-y-1">
            {/* Category */}
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
              {article.category || 'WELLNESS'}
            </div>

            {/* Title */}
            <h3 className="font-serif text-sm font-medium leading-tight line-clamp-2 group-hover:text-primary transition-colors duration-200">
              {article.title}
            </h3>

            {/* Read Time */}
            <div className="text-[9px] uppercase tracking-wider text-muted-foreground/70">
              {article.readingTime || 3} MIN READ
            </div>
          </div>
        </Link>
      </motion.div>
    </StaggeredItem>
  );
}

/**
 * WellSection - Compact symmetrical grid layout like Instagram
 * Minimal design with small gaps and no large cards
 */
export function WellSection({ articles, className }: WellSectionProps) {
  const { ref, controls, variants } = useScrollAnimation(fadeInUpVariants, 0.1);

  // Take 12 articles for a nice compact grid
  const wellArticles: WellArticle[] = articles.slice(0, 12).map(article => ({
    ...article,
    // Ensure category exists
    category: article.category || 'WELLNESS'
  }));

  return (
    <motion.section
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={variants}
      className={cn('py-8 bg-background', className)}
    >
      {/* Compact container */}
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          variants={fadeInUpVariants}
          className="mb-6"
        >
          <h2 className="font-serif text-3xl font-bold tracking-tight">
            Well
          </h2>
          <div className="w-full h-0.5 bg-border mt-3"></div>
        </motion.div>

        {/* Compact Symmetrical Grid Layout */}
        {wellArticles.length > 0 ? (
          <StaggeredContainer threshold={0.1}>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-1 md:gap-2">
              {wellArticles.map((article, index) => (
                <WellItem
                  key={article.slug}
                  article={article}
                  index={index}
                />
              ))}
            </div>
          </StaggeredContainer>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <p>No wellness articles available</p>
          </div>
        )}
      </div>
    </motion.section>
  );
}

export default WellSection;
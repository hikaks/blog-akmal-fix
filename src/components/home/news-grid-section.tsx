'use client';

import { motion } from 'framer-motion';
import { AthleticLeftArticle } from './athletic-left-article';
import { AthleticRightArticle } from './athletic-right-article';
import { AthleticFeaturedArticle } from './athletic-featured-article';
import { cn } from '@/lib/utils';
import {
  useScrollAnimation,
  fadeInUpVariants,
  StaggeredContainer,
  StaggeredItem
} from '@/lib/animations';
import { Article } from '@/types/content';

interface NewsGridSectionProps {
  articles: Article[];
  className?: string;
}

/**
 * NewsGridSection - The Athletic style news section
 * 3-column asymmetric layout with featured article in middle, typography-first design
 */
export function NewsGridSection({ articles, className }: NewsGridSectionProps) {
  const { ref, controls, variants } = useScrollAnimation(fadeInUpVariants, 0.1);

  // Take 11 articles for The Athletic layout (1 featured + 6 left + 4 right)
  const newsArticles = articles.slice(0, 11);
  
  // Distribute articles across columns
  const featuredArticle = newsArticles[0]; // Middle column - featured
  const leftArticles = newsArticles.slice(1, 7); // Left column - 6 articles
  const rightArticles = newsArticles.slice(7, 11); // Right column - 4 articles

  return (
    <motion.section
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={variants}
      className={cn('py-16 bg-background', className)}
    >
      <div className="container mx-auto px-4">
        {/* Section Header - The Athletic Style */}
        <motion.div
          variants={fadeInUpVariants}
          className="mb-8"
        >
          <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            More News
          </h2>
          <div className="w-full h-0.5 bg-border mt-3"></div>
        </motion.div>

        {/* News Layout - The Athletic Style 3-Column Grid */}
        {newsArticles.length > 0 ? (
          <StaggeredContainer threshold={0.1}>
            <div className="grid grid-cols-12 gap-6 lg:gap-8">
              {/* Left Column - 25% (3/12) */}
              <div className="col-span-12 lg:col-span-3">
                <div className="space-y-0">
                  {leftArticles.map((article, index) => (
                    <AthleticLeftArticle
                      key={article.slug}
                      article={article}
                      index={index}
                    />
                  ))}
                </div>
              </div>

              {/* Middle Column - 42% (5/12) - Featured Article */}
              <div className="col-span-12 lg:col-span-5">
                {featuredArticle && (
                  <AthleticFeaturedArticle
                    article={featuredArticle}
                  />
                )}
              </div>

              {/* Right Column - 33% (4/12) */}
              <div className="col-span-12 lg:col-span-4">
                <div className="space-y-0">
                  {rightArticles.map((article, index) => (
                    <AthleticRightArticle
                      key={article.slug}
                      article={article}
                      index={index}
                    />
                  ))}
                </div>
              </div>
            </div>
          </StaggeredContainer>
        ) : (
          <div className="text-center py-16 text-muted-foreground">
            <p>No news articles available</p>
          </div>
        )}
      </div>
    </motion.section>
  );
}

export default NewsGridSection;
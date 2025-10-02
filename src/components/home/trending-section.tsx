'use client';

import { motion } from 'framer-motion';
import { ArticleCard } from '@/components/blog';
import { Article } from '@/types/content';
import { TrendingUp, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  useScrollAnimation, 
  fadeInUpVariants, 
  StaggeredContainer, 
  StaggeredItem 
} from '@/lib/animations';

interface TrendingSectionProps {
  articles: Article[];
  maxArticles?: number;
  className?: string;
}

export function TrendingSection({ articles, maxArticles = 5, className }: TrendingSectionProps) {
  const { ref, controls, variants } = useScrollAnimation(fadeInUpVariants, 0.1);
  const trendingArticles = articles.slice(0, maxArticles);

  return (
    <motion.section 
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={variants}
      className={cn('py-16 bg-muted/30', className)}
    >
      <div className="container mx-auto px-4">
        <motion.div 
          variants={fadeInUpVariants}
          className="flex items-center space-x-3 mb-8"
        >
          <TrendingUp className="h-6 w-6 text-primary" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight">
            Trending Now
          </h2>
          <div className="flex-1 h-px bg-border" />
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Last 24 hours</span>
          </div>
        </motion.div>

        <StaggeredContainer threshold={0.1}>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {trendingArticles.map((article, index) => (
              <StaggeredItem key={article.slug} delay={index * 0.1}>
                <div className="relative">
                  {/* Ranking Number */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                    className="absolute -top-2 -left-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm"
                  >
                    {index + 1}
                  </motion.div>
                  
                  <ArticleCard
                    article={article}
                    variant="compact"
                    showAuthor={false}
                    showCategory={false}
                    showReadingTime={false}
                    className="pt-2 pl-8"
                  />
                </div>
              </StaggeredItem>
            ))}
          </div>
        </StaggeredContainer>
      </div>
    </motion.section>
  );
}
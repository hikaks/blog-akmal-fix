'use client';

import { motion } from 'framer-motion';
import { FeaturedArticle } from '@/components/blog';
import { Article } from '@/types/content';
import { cn } from '@/lib/utils';
import { useScrollAnimation, fadeInUpVariants } from '@/lib/animations';

interface HeroSectionProps {
  featuredArticle: Article;
  className?: string;
}

export function HeroSection({ featuredArticle, className }: HeroSectionProps) {
  const { ref, controls, variants } = useScrollAnimation(fadeInUpVariants, 0.1);

  return (
    <motion.section
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={variants}
      className={cn('relative overflow-hidden', className)}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      <div className="relative px-4 sm:px-6 lg:px-8">
        <FeaturedArticle
          article={featuredArticle}
          variant="hero"
          showAuthor={true}
          showExcerpt={true}
        />
      </div>
    </motion.section>
  );
}
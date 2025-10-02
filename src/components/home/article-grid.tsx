'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  useScrollAnimation,
  fadeInUpVariants,
  StaggeredContainer,
  StaggeredItem
} from '@/lib/animations';
import { Article } from '@/types/content';

interface ArticleGridProps {
  mainArticles: Article[];
  sidebarArticles: Article[];
  className?: string;
}

/**
 * MainContentItem - Component untuk menampilkan artikel di kolom utama
 * New York Times style dengan large headlines dan prominent images
 */
function MainContentItem({ article, index }: { article: Article; index: number }) {
  const hasInlineImage = index % 3 === 0; // Every 3rd article gets inline image

  return (
    <StaggeredItem key={article.slug} delay={index * 0.1}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        className="pb-8 mb-8 last:pb-0 last:mb-0"
      >
        <Link href={`/post/${article.slug}`} className="group block">
          {/* Category & Read Time */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                {article.category || 'NEWS'}
              </span>
              {article.subcategory && (
                <span className="text-xs text-muted-foreground/70 uppercase">
                  {article.subcategory}
                </span>
              )}
            </div>
            <div className="text-xs text-muted-foreground italic">
              {article.readingTime || 5} MIN READ
            </div>
          </div>

          {/* NYT-Style Layout Variations */}
          {hasInlineImage && article.image ? (
            // INLINE IMAGE LAYOUT (like "The $400 Million Restaurant Man")
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 min-w-0">
                <h1 className="font-serif text-2xl md:text-3xl font-bold leading-tight mb-3 group-hover:text-primary transition-colors">
                  {article.title}
                </h1>
                {article.excerpt && (
                  <p className="text-muted-foreground text-base leading-relaxed mb-3 line-clamp-3">
                    {article.excerpt}
                  </p>
                )}
                <div className="text-sm text-muted-foreground">
                  By {article.author || 'Unknown Author'}
                </div>
              </div>
              <div className="md:w-80 flex-shrink-0">
                <div className="relative h-48 md:h-40 overflow-hidden rounded-md">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 320px"
                  />
                </div>
                {article.imageCaption && (
                  <p className="text-xs text-muted-foreground mt-2 italic">
                    {article.imageCaption}
                  </p>
                )}
              </div>
            </div>
          ) : (
            // FULL-WIDTH IMAGE LAYOUT (standard NYT style)
            <div>
              <h1 className="font-serif text-2xl md:text-3xl font-bold leading-tight mb-3 group-hover:text-primary transition-colors">
                {article.title}
              </h1>
              {article.excerpt && (
                <p className="text-muted-foreground text-base leading-relaxed mb-4 line-clamp-3">
                  {article.excerpt}
                </p>
              )}

              {/* Full-width image below headline */}
              {article.image && (
                <div className="relative h-64 md:h-80 overflow-hidden rounded-md my-6">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 768px"
                  />
                </div>
              )}

              {/* Article metadata */}
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div>
                  By <span className="font-medium">{article.author || 'Unknown Author'}</span>
                  <span className="mx-2">•</span>
                  <span>
                    {new Date(article.publishedAt).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                {article.imageCaption && (
                  <span className="text-xs text-muted-foreground italic max-w-xs text-right">
                    {article.imageCaption}
                  </span>
                )}
              </div>
            </div>
          )}
        </Link>
      </motion.div>
    </StaggeredItem>
  );
}

/**
 * SidebarItem - Component untuk menampilkan artikel di sidebar
 * New York Times "Most Shared" style
 */
function SidebarItem({ article, index }: { article: Article; index: number }) {
  return (
    <StaggeredItem key={article.slug} delay={index * 0.05}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: index * 0.05, duration: 0.3 }}
        className="pb-4 mb-4 last:pb-0 last:mb-0"
      >
        <Link href={`/post/${article.slug}`} className="group block">
          <div className="flex items-start space-x-3">
            {/* Thumbnail - NYT style */}
            <div className="relative w-20 h-16 flex-shrink-0 overflow-hidden rounded-sm">
              {article.image ? (
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="80px"
                />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <span className="text-xs font-bold text-muted-foreground/60">
                    {article.title.charAt(0)}
                  </span>
                </div>
              )}
            </div>

            {/* Article Content */}
            <div className="flex-1 min-w-0">
              {/* Article Title */}
              <h4 className="font-serif text-sm font-medium leading-tight mb-1 line-clamp-2 group-hover:text-primary transition-colors">
                {article.title}
              </h4>

              {/* Meta Info */}
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="truncate">
                  {article.author || 'Unknown Author'}
                </span>
                <span className="shrink-0">
                  {new Date(article.publishedAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    </StaggeredItem>
  );
}

/**
 * ArticleGrid - Main component dengan responsive layout
 * Desktop: 2-column grid (2/3 main + 1/3 sidebar)
 * Mobile: Single column (sidebar di bawah main content)
 */
export function ArticleGrid({ mainArticles, sidebarArticles, className }: ArticleGridProps) {
  const { ref, controls, variants } = useScrollAnimation(fadeInUpVariants, 0.1);

  return (
    <motion.section
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={variants}
      className={cn('py-16 bg-background', className)}
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          variants={fadeInUpVariants}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight mb-4 hover:text-primary transition-colors duration-300">
            Latest Articles
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto hover:text-foreground/80 transition-colors duration-300">
            Explore our most recent insights and analysis from expert contributors
          </p>
        </motion.div>

        {/* NYT-Style Layout */}
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Main Content Column - 2/3 width on desktop */}
          <div className="lg:col-span-2">
            <div className="pl-6">
              {mainArticles.length > 0 ? (
                mainArticles.map((article, index) => (
                  <MainContentItem key={article.slug} article={article} index={index} />
                ))
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <p>No articles available</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Column - 1/3 width on desktop, full width on mobile */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="lg:sticky lg:top-8"
            >
              {/* Sidebar Header - NYT style */}
              <div className="mb-6">
                <h3 className="font-serif text-xl font-bold mb-2">MOST SHARED</h3>
                <div className="h-px bg-border/30"></div>
              </div>

              {/* Sidebar Articles */}
              <div className="space-y-0">
                {sidebarArticles.length > 0 ? (
                  sidebarArticles.map((article, index) => (
                    <SidebarItem key={article.slug} article={article} index={index} />
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="text-sm">No popular stories available</p>
                  </div>
                )}
              </div>

              {/* Newsletter Signup - NYT style */}
              <div className="mt-8 pt-6 border-t border/30">
                <div className="bg-muted/50 p-4 rounded-sm">
                  <h4 className="font-serif text-sm font-bold mb-2">
                    STAY INFORMED
                  </h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    Get the best of The Times delivered to your inbox
                  </p>
                  <div className="space-y-2">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full px-3 py-2 text-sm border border-input bg-background rounded-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                    />
                    <button className="w-full bg-primary text-primary-foreground py-2 text-sm font-medium hover:bg-primary/90 transition-colors">
                      Sign Up
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    By signing up you agree to our Terms of Use and Privacy Policy
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default ArticleGrid;
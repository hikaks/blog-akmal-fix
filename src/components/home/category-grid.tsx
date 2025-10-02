'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CategoryPill } from '@/components/blog';
import { ArticleCard } from '@/components/blog';
import { Article, Category } from '@/types/content';
import { cn } from '@/lib/utils';
import { 
  useScrollAnimation, 
  fadeInUpVariants, 
  StaggeredContainer, 
  StaggeredItem 
} from '@/lib/animations';

interface CategoryGridProps {
  categories: Category[];
  articlesByCategory: Record<string, Article[]>;
  className?: string;
}

export function CategoryGrid({ categories, articlesByCategory, className }: CategoryGridProps) {
  const { ref, controls, variants } = useScrollAnimation(fadeInUpVariants, 0.1);

  return (
    <motion.section 
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={variants}
      className={cn('py-16', className)}
    >
      <div className="container mx-auto px-4">
        <motion.div 
          variants={fadeInUpVariants}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Explore Categories
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Dive into our comprehensive coverage across politics, business, technology, science, health, and culture.
          </p>
        </motion.div>

        <StaggeredContainer threshold={0.1}>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => {
              const categoryArticles = articlesByCategory[category.slug] || [];
              const featuredArticles = categoryArticles.slice(0, 3);

              return (
                <StaggeredItem key={category.slug} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-sm h-full">
                      <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                          <CardTitle className="font-serif text-xl">
                            <Link 
                              href={`/category/${category.slug}`}
                              className="hover:text-primary transition-colors"
                            >
                              {category.name}
                            </Link>
                          </CardTitle>
                          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {category.description}
                        </p>
                      </CardHeader>
                      
                      <CardContent className="space-y-4">
                        {featuredArticles.length > 0 ? (
                          <>
                            {/* Featured Article */}
                            {featuredArticles[0] && (
                              <div>
                                <CategoryPill 
                                  category={featuredArticles[0].category}
                                  subcategory={featuredArticles[0].subcategory}
                                  variant="small"
                                  className="mb-2"
                                />
                                <Link 
                                  href={`/post/${featuredArticles[0].slug}`}
                                  className="group/article block"
                                >
                                  <h3 className="font-semibold text-sm line-clamp-2 group-hover/article:text-primary transition-colors">
                                    {featuredArticles[0].title}
                                  </h3>
                                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                    {featuredArticles[0].excerpt}
                                  </p>
                                </Link>
                              </div>
                            )}
                            
                            {/* Additional Articles */}
                            {featuredArticles.slice(1).map((article) => (
                              <div key={article.slug} className="pt-3 border-t">
                                <Link 
                                  href={`/post/${article.slug}`}
                                  className="group/article block"
                                >
                                  <h4 className="text-sm font-medium line-clamp-2 group-hover/article:text-primary transition-colors">
                                    {article.title}
                                  </h4>
                                </Link>
                              </div>
                            ))}
                          </>
                        ) : (
                          <div className="text-center py-8">
                            <TrendingUp className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">
                              No articles in this category yet.
                            </p>
                          </div>
                        )}
                        
                        {/* View All Link */}
                        <div className="pt-4 border-t">
                          <Link 
                            href={`/category/${category.slug}`}
                            className="flex items-center space-x-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                          >
                            <span>View all {category.name.toLowerCase()} articles</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </StaggeredItem>
              );
            })}
          </div>
        </StaggeredContainer>
      </div>
    </motion.section>
  );
}
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Category, Subcategory, Article } from '@/types/content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRight, TrendingUp, Filter, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useScrollAnimation, fadeInUpVariants } from '@/lib/animations';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

interface CategorySidebarProps {
  category: Category;
  subcategory?: Subcategory;
  subcategories?: (Subcategory & { articleCount: number })[];
  otherCategoriesArticles: Article[];
  currentSubcategory?: string | null;
  sortOption: string;
}

export function CategorySidebar({ 
  category, 
  subcategory,
  subcategories = [], 
  otherCategoriesArticles, 
  currentSubcategory,
  sortOption 
}: CategorySidebarProps) {
  const { ref, controls, variants } = useScrollAnimation(fadeInUpVariants, 0.2);
  const router = useRouter();
  const searchParams = useSearchParams();
  const [currentSort, setCurrentSort] = useState(sortOption);

  const handleSortChange = (value: string) => {
    setCurrentSort(value);
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', value);
    router.push(`?${params.toString()}`);
  };

  // Update current sort when sortOption prop changes
  useEffect(() => {
    setCurrentSort(sortOption);
  }, [sortOption]);

  return (
    <motion.aside 
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={variants}
      className="space-y-6"
    >
      {/* Sort Options */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2 text-lg">
            <Filter className="h-5 w-5" />
            <span>Sort By</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={currentSort} onValueChange={handleSortChange}>
            <SelectTrigger>
              <SelectValue placeholder="Sort articles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="popular">Most Popular</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Subcategories */}
      {subcategories.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-lg">
              <TrendingUp className="h-5 w-5" />
              <span>Subcategories</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {subcategories.map((sub) => (
              <Link
                key={sub.slug}
                href={`/category/${category.slug}/${sub.slug}`}
                className={cn(
                  "flex items-center justify-between p-3 rounded-lg border transition-colors hover:bg-muted/50",
                  currentSubcategory === sub.slug && "bg-muted border-primary"
                )}
              >
                <div>
                  <h4 className="font-medium">{sub.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {sub.articleCount} {sub.articleCount === 1 ? 'article' : 'articles'}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            ))}
            
            {/* Back to main category link */}
            {currentSubcategory && (
              <Link
                href={`/category/${category.slug}`}
                className="flex items-center justify-center p-3 rounded-lg border border-dashed transition-colors hover:bg-muted/50"
              >
                <span className="text-sm font-medium">View all {category.name} articles</span>
              </Link>
            )}
          </CardContent>
        </Card>
      )}

      {/* Recent from Other Categories */}
      {otherCategoriesArticles.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Clock className="h-5 w-5" />
              <span>From Other Categories</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {otherCategoriesArticles.map((article) => (
              <div key={article.slug} className="space-y-2">
                <Link 
                  href={`/post/${article.slug}`}
                  className="group block"
                >
                  <h4 className="font-medium line-clamp-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </h4>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Badge variant="outline" className="text-xs">
                      {article.category}
                    </Badge>
                    <span>•</span>
                    <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                  </div>
                </Link>
              </div>
            ))}
            
            <Button variant="outline" className="w-full" asChild>
              <Link href="/">
                <span>Browse All Categories</span>
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Category Info */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">About This Category</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            {category.description || `Explore comprehensive coverage of ${category.name.toLowerCase()} with expert analysis and insights.`}
          </p>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Articles</span>
              <span className="font-medium">
                {subcategories.reduce((total, sub) => total + sub.articleCount, 0)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subcategories</span>
              <span className="font-medium">{subcategories.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Last Updated</span>
              <span className="font-medium">Today</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.aside>
  );
}
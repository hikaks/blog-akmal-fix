'use client';

import { motion } from 'framer-motion';
import { Category, Subcategory } from '@/types/content';
import { Badge } from '@/components/ui/badge';
import { Calendar, TrendingUp, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useScrollAnimation, fadeInUpVariants } from '@/lib/animations';

interface CategoryHeaderProps {
  category: Category;
  subcategory?: Subcategory;
  totalArticles: number;
  currentSubcategory?: string | null;
}

export function CategoryHeader({ 
  category, 
  subcategory, 
  totalArticles, 
  currentSubcategory 
}: CategoryHeaderProps) {
  const { ref, controls, variants } = useScrollAnimation(fadeInUpVariants, 0.1);

  const displayName = subcategory?.name || category.name;
  const displayDescription = subcategory?.description || category.description;

  return (
    <motion.header 
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={variants}
      className="space-y-6"
    >
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
        <a href="/" className="hover:text-foreground transition-colors">Home</a>
        <span>/</span>
        <a 
          href={`/category/${category.slug}`}
          className={cn(
            "hover:text-foreground transition-colors",
            currentSubcategory && !subcategory && "text-foreground font-medium"
          )}
        >
          {category.name}
        </a>
        {subcategory && (
          <>
            <span>/</span>
            <span className="text-foreground font-medium">{subcategory.name}</span>
          </>
        )}
      </nav>

      {/* Category Title and Description */}
      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            {displayName}
          </h1>
          <Badge variant="secondary" className="text-sm">
            {totalArticles} {totalArticles === 1 ? 'Article' : 'Articles'}
          </Badge>
        </div>
        
        {displayDescription && (
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
            {displayDescription}
          </p>
        )}
      </div>

      {/* Category Stats */}
      <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
        <div className="flex items-center space-x-2">
          <FileText className="h-4 w-4" />
          <span>{totalArticles} articles</span>
        </div>
        
        {category.subcategories && category.subcategories.length > 0 && (
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-4 w-4" />
            <span>{category.subcategories.length} subcategories</span>
          </div>
        )}
        
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4" />
          <span>Updated regularly</span>
        </div>
      </div>

      {/* Subcategory Pills (if on main category page) */}
      {!currentSubcategory && category.subcategories && category.subcategories.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Explore Subcategories
          </h3>
          <div className="flex flex-wrap gap-2">
            {category.subcategories.map((sub) => (
              <a
                key={sub.slug}
                href={`/category/${category.slug}/${sub.slug}`}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-muted hover:bg-muted/80 transition-colors"
              >
                {sub.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </motion.header>
  );
}
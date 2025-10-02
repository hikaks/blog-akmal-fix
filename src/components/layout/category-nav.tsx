'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { clientCategoryService } from '@/lib/client-category-service';
import { Category } from '@/types/content';

interface CategoryNavProps {
  className?: string;
  variant?: 'horizontal' | 'vertical';
}

export function CategoryNav({ className, variant = 'horizontal' }: CategoryNavProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        setIsLoading(true);
        const fetchedCategories = await clientCategoryService.getCategories();
        setCategories(fetchedCategories);
      } catch (error) {
        console.error('Error loading categories:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadCategories();
  }, []);

  const handleDropdownToggle = (slug: string) => {
    setActiveDropdown(activeDropdown === slug ? null : slug);
  };

  const closeDropdown = () => {
    setActiveDropdown(null);
  };

  if (variant === 'vertical') {
    if (isLoading) {
      return (
        <nav className={cn('space-y-1', className)}>
          <div className="flex items-center justify-center py-4">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="ml-2 text-sm text-muted-foreground">Loading categories...</span>
          </div>
        </nav>
      );
    }

    if (categories.length === 0) {
      return (
        <nav className={cn('space-y-1', className)}>
          <div className="text-center py-4 text-sm text-muted-foreground">
            No categories available
          </div>
        </nav>
      );
    }

    return (
      <nav className={cn('space-y-1', className)}>
        {categories.map((category) => (
          <div key={category.slug} className="relative">
            <button
              onClick={() => {
                if (category.subcategories && category.subcategories.length > 0) {
                  handleDropdownToggle(category.slug);
                } else {
                  window.location.href = category.href || `/category/${category.slug}`;
                }
              }}
              className="flex w-full items-center justify-between px-3 py-2 text-sm font-medium text-left transition-colors hover:bg-accent hover:text-accent-foreground rounded-md"
            >
              <span className="flex-1 text-left">
                {category.name}
              </span>
              {category.subcategories && category.subcategories.length > 0 && (
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform',
                    activeDropdown === category.slug && 'rotate-180'
                  )}
                />
              )}
            </button>

            {category.subcategories && category.subcategories.length > 0 && activeDropdown === category.slug && (
              <div className="ml-4 mt-1 space-y-1">
                {category.subcategories.map((sub) => (
                  <Link
                    key={sub.slug}
                    href={sub.href || `/category/${category.slug}/${sub.slug}`}
                    className="block px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground hover:bg-accent rounded-md"
                  >
                    {sub.name}
                    {sub.articleCount && (
                      <span className="ml-2 text-xs text-muted-foreground">
                        ({sub.articleCount})
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    );
  }

  if (isLoading) {
    return (
      <nav className={cn('border-b border-gray-200 bg-white', className)}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center py-4">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="ml-2 text-sm text-gray-500">Loading categories...</span>
          </div>
        </div>
      </nav>
    );
  }

  if (categories.length === 0) {
    return (
      <nav className={cn('border-b border-gray-200 bg-white', className)}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center py-4">
            <span className="text-sm text-gray-500">No categories available</span>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className={cn('border-b bg-background', className)}>
      <div className="max-w-7xl mx-auto px-4">
        <ul className="flex flex-wrap items-center">
          {categories.map((category) => {
            const hasSubcategories = category.subcategories && category.subcategories.length > 0;
            const isActive = activeDropdown === category.slug;

            return (
              <li key={category.slug} className="relative group">
                {hasSubcategories ? (
                  // Category with dropdown
                  <>
                    <button
                      onMouseEnter={() => setActiveDropdown(category.slug)}
                      onMouseLeave={() => setActiveDropdown(null)}
                      className="flex items-center px-5 py-4 text-sm font-medium text-foreground hover:text-muted-foreground transition-colors border-b-2 border-transparent hover:border-muted-foreground/30"
                    >
                      {category.name}
                      <ChevronDown
                        className={cn(
                          "ml-1 h-4 w-4 transition-transform",
                          isActive && "rotate-180"
                        )}
                      />
                    </button>

                    {/* Dropdown Menu - Theme Aware */}
                    <div
                      className={cn(
                        "absolute top-full left-0 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200",
                        isActive && "opacity-100 visible"
                      )}
                      onMouseEnter={() => setActiveDropdown(category.slug)}
                      onMouseLeave={closeDropdown}
                    >
                      <div className="bg-background border border-border shadow-lg min-w-[200px] py-2">
                        {category.subcategories?.map((sub) => (
                          <Link
                            key={sub.slug}
                            href={sub.href || `/category/${category.slug}/${sub.slug}`}
                            className="block px-4 py-2 text-sm text-foreground hover:bg-accent transition-colors"
                            onClick={closeDropdown}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  // Category without dropdown - direct link
                  <Link
                    href={category.href || `/category/${category.slug}`}
                    className="block px-5 py-4 text-sm font-medium text-foreground hover:text-muted-foreground transition-colors border-b-2 border-transparent hover:border-muted-foreground/30"
                  >
                    {category.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
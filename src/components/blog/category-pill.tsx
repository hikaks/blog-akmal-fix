import Link from 'next/link';
import { cn } from '@/lib/utils';

interface CategoryPillProps {
  category: string;
  subcategory?: string;
  href?: string;
  variant?: 'default' | 'large' | 'small';
  className?: string;
  interactive?: boolean; // New prop to control if it should be a link or just display
}

export function CategoryPill({
  category,
  subcategory,
  href,
  variant = 'default',
  className,
  interactive = true // Default to true for backward compatibility
}: CategoryPillProps) {
  const defaultHref = subcategory
    ? `/category/${category.toLowerCase()}/${subcategory.toLowerCase()}`
    : `/category/${category.toLowerCase()}`;

  const linkHref = href || defaultHref;

  const sizeClasses = {
    default: 'px-3 py-1 text-xs font-medium',
    large: 'px-4 py-2 text-sm font-semibold',
    small: 'px-2 py-1 text-xs font-medium',
  };

  const baseClasses = cn(
    'inline-flex items-center rounded-full border bg-background text-foreground transition-colors',
    sizeClasses[variant],
    interactive && 'hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 cursor-pointer',
    !interactive && 'cursor-default',
    className
  );

  const displayText = subcategory ? subcategory : category;

  // If not interactive, just render a span/div
  if (!interactive) {
    return (
      <span className={baseClasses}>
        {displayText}
      </span>
    );
  }

  // If interactive, render as a link
  return (
    <Link
      href={linkHref}
      className={baseClasses}
    >
      {displayText}
    </Link>
  );
}
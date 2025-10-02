import { Search } from 'lucide-react';
import Link from 'next/link';

interface SearchBreadcrumbProps {
  query: string;
  resultsCount?: number;
}

export function SearchBreadcrumb({ query, resultsCount }: SearchBreadcrumbProps) {
  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
      <Link href="/" className="hover:text-foreground transition-colors">
        Home
      </Link>
      <span>/</span>
      <div className="flex items-center space-x-2">
        <Search className="h-4 w-4" />
        <span>Search</span>
      </div>
      {query && (
        <>
          <span>/</span>
          <div className="flex items-center space-x-2">
            <span className="text-foreground font-medium">
              &quot;{query}&quot;
            </span>
            {resultsCount !== undefined && (
              <span className="text-xs bg-muted px-2 py-1 rounded-full">
                {resultsCount} results
              </span>
            )}
          </div>
        </>
      )}
    </nav>
  );
}
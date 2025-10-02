'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Search, Filter, ChevronDown } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArticleCard } from '@/components/blog/ArticleCard'
import { SearchBreadcrumb } from '@/components/blog/search-breadcrumb'
import { Article } from '@/types/content'
import { searchArticles } from '@/lib/client-search'
import { Skeleton } from '@/components/ui/skeleton'

interface SearchResultsProps {
  query: string
  initialResults: Article[]
}

export function SearchResults({ query, initialResults }: SearchResultsProps) {
  const searchParams = useSearchParams()
  const [results, setResults] = useState<Article[]>(initialResults)
  const [isLoading, setIsLoading] = useState(false)

  // Perform search
  const performSearch = async (newQuery: string) => {
    setIsLoading(true)
    try {
      const searchResults = await searchArticles(newQuery)
      setResults(searchResults)
    } catch (error) {
      console.error('Search failed:', error)
      setResults([])
    } finally {
      setIsLoading(false)
    }
  }

  // Simplified search - just use current results

  return (
    <div className="space-y-6">
      {/* Search breadcrumb */}
      <SearchBreadcrumb query={query} resultsCount={results.length} />

      {/* Search header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Search Results</h1>
          <p className="text-muted-foreground">
            {query && `Search for "${query}" found ${results.length} results`}
          </p>
        </div>
      </div>

      {/* Search results */}
      <div className="space-y-6">
        {isLoading ? (
          <div className="grid gap-6">
            {[...Array(3)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                    <div className="flex items-center gap-4">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : results.length > 0 ? (
          <div className="grid gap-6">
            {results.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="max-w-md mx-auto">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No results found</h3>
                <p className="text-muted-foreground mb-4">
                  Try using different keywords
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Search suggestions:</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Badge variant="secondary" className="cursor-pointer">Indonesia</Badge>
                    <Badge variant="secondary" className="cursor-pointer">Business</Badge>
                    <Badge variant="secondary" className="cursor-pointer">Technology</Badge>
                    <Badge variant="secondary" className="cursor-pointer">Investment</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Search statistics */}
      {results.length > 0 && (
        <div className="text-center text-sm text-muted-foreground">
          Found {results.length} results
        </div>
      )}

      {/* Related searches for no results */}
      {results.length === 0 && query && (
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-medium mb-4">Try these searches:</h3>
            <div className="flex flex-wrap gap-2">
              {['Business', 'Technology', 'Investment', 'Indonesia', 'Finance', 'Marketing'].map((term) => (
                <Badge
                  key={term}
                  variant="secondary"
                  className="cursor-pointer hover:bg-secondary/80"
                  onClick={() => {
                    window.location.href = `/search?q=${encodeURIComponent(term)}`;
                  }}
                >
                  {term}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
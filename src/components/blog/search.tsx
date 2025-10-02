'use client'

import { useState, useEffect, useCallback } from 'react'
import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { useRouter } from 'next/navigation'
import { debounce } from 'lodash'
import { Article } from '@/types/content'
import { searchArticles, getPopularSearchTerms } from '@/lib/client-search'
import { Skeleton } from '@/components/ui/skeleton'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Article[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [popularSearches, setPopularSearches] = useState<string[]>([])
  const router = useRouter()

  // Search function
  const performSearch = useCallback(
    debounce(async (searchQuery: string) => {
      if (!searchQuery.trim()) {
        setResults([])
        setIsSearching(false)
        return
      }

      setIsSearching(true)
      try {
        const searchResults = await searchArticles(searchQuery)
        setResults(searchResults)
      } catch (error) {
        console.error('Search failed:', error)
        setResults([])
      } finally {
        setIsSearching(false)
      }
    }, 300),
    []
  )

  // Listen for input changes
  useEffect(() => {
    if (query) {
      performSearch(query)
    } else {
      setResults([])
    }
    return () => {
      performSearch.cancel()
    }
  }, [query, performSearch])

  // Load recent searches and popular terms
  useEffect(() => {
    const saved = localStorage.getItem('recent-searches')
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }

    // Load popular search terms
    getPopularSearchTerms().then(setPopularSearches)
  }, [])

  // Save search history
  const saveSearch = (searchQuery: string) => {
    const newSearches = [searchQuery, ...recentSearches.filter(s => s !== searchQuery)].slice(0, 5)
    setRecentSearches(newSearches)
    localStorage.setItem('recent-searches', JSON.stringify(newSearches))
  }

  // Handle search
  const handleSearch = (searchQuery: string) => {
    if (searchQuery.trim()) {
      saveSearch(searchQuery)
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      onClose()
    }
  }

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
      {/* Background overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            onClose()
          }
        }}
        aria-label="Close search"
      />

      {/* Search modal */}
      <Card className="relative w-full max-w-2xl max-h-[80vh] overflow-hidden shadow-2xl">
        <CardContent className="p-0">
          {/* Search input */}
          <div className="flex items-center gap-2 p-4 border-b">
            <Search className="h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search articles, authors, tags..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSearch(query)
                }
              }}
              className="border-0 focus-visible:ring-0 text-base"
              autoFocus
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Search results */}
          <div className="max-h-[60vh] overflow-y-auto">
            {isSearching ? (
              <div className="p-4 space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-3 w-full" />
                  </div>
                ))}
              </div>
            ) : query ? (
              <div className="p-4">
                {results.length > 0 ? (
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      Found {results.length} results
                    </p>
                    {results.map((article) => (
                      <SearchResultItem
                        key={article.slug}
                        article={article}
                        query={query}
                        onClick={() => handleSearch(query)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No results found</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Try using different keywords
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4">
                {/* Recent searches */}
                {recentSearches.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-sm font-medium text-muted-foreground mb-3">
                      Recent Searches
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {recentSearches.map((search) => (
                        <Badge
                          key={search}
                          variant="secondary"
                          className="cursor-pointer hover:bg-secondary/80"
                          onClick={() => {
                            setQuery(search)
                            handleSearch(search)
                          }}
                        >
                          {search}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Search suggestions */}
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-3">
                    Popular Searches
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {popularSearches.map((term) => (
                      <Badge
                        key={term}
                        variant="outline"
                        className="cursor-pointer hover:bg-accent justify-center"
                        onClick={() => {
                          setQuery(term)
                          handleSearch(term)
                        }}
                      >
                        {term}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Search result item component
function SearchResultItem({ article, query, onClick }: { article: Article; query: string; onClick: () => void }) {
  const highlightText = (text: string) => {
    if (!query) return text

    const regex = new RegExp(`(${query})`, 'gi')
    const parts = text.split(regex)

    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-200 text-yellow-900 px-0.5 rounded">
          {part}
        </mark>
      ) : (
        part
      )
    )
  }

  return (
    <div
      className="p-4 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
      onClick={() => {
        window.location.href = `/post/${article.slug}`
        onClick()
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          window.location.href = `/post/${article.slug}`
          onClick()
        }
      }}
    >
      <h3 className="font-medium mb-1">
        {highlightText(article.title)}
      </h3>
      <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
        {highlightText(article.excerpt)}
      </p>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>{article.author}</span>
        <span>•</span>
        <span>{new Date(article.publishedAt).toLocaleDateString('en-US')}</span>
        <span>•</span>
        <span>{article.readingTime} min read</span>
      </div>
    </div>
  )
}

// Search trigger button
export function SearchButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(true)}
        className="relative"
        aria-label="Search"
      >
        <Search className="h-4 w-4" />
        <span className="hidden sm:inline ml-2">Search</span>
        <kbd className="hidden md:inline-flex items-center justify-center ml-2 px-1.5 py-0.5 text-xs font-mono bg-muted rounded">
          ⌘K
        </kbd>
      </Button>

      <SearchModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  )
}

// Global search keyboard shortcut
export function SearchKeyboardShortcut() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  return <SearchModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
}
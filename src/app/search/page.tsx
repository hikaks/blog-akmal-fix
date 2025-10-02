import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MainLayout } from '@/components/layout/main-layout'
import { SearchResults } from '@/components/blog/search-results'
import { contentService } from '@/lib/content-service'

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  const query = q || '';

  if (!query) {
    return {
      title: 'Search',
      description: 'Search blog articles, authors, tags and more',
    }
  }

  return {
    title: `Search: ${query}`,
    description: `Search results for "${query}"`,
  }
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = q || '';
  
  if (!query) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl font-bold mb-4">Search Blog</h1>
            <p className="text-muted-foreground mb-8">
              Enter keywords to search articles, authors, tags and more
            </p>
          </div>
        </div>
      </MainLayout>
    )
  }

  const results = await contentService.searchArticles(query)

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <SearchResults query={query} initialResults={results} />
        </div>
      </div>
    </MainLayout>
  )
}
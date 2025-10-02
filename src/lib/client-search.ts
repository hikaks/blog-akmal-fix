import { Article } from '@/types/content';

// Client-side search that uses API calls
export interface SearchResult {
  articles: Article[];
  total: number;
}

// Search articles via API
export async function searchArticles(query: string): Promise<Article[]> {
  if (!query || query.trim().length < 2) {
    return [];
  }

  // Handle server-side vs client-side
  const baseUrl = typeof window !== 'undefined'
    ? ''
    : process.env.NODE_ENV === 'development'
      ? 'http://localhost:3000'
      : 'https://your-domain.com';

  try {
    const response = await fetch(`${baseUrl}/api/search?q=${encodeURIComponent(query.trim())}`);
    if (!response.ok) {
      throw new Error('Search failed');
    }

    const result = await response.json();
    return result.articles || [];
  } catch (error) {
    console.error('Search error:', error);
    return [];
  }
}

// Get popular search terms (static for now)
export async function getPopularSearchTerms(): Promise<string[]> {
  return [
    'Indonesia',
    'Business',
    'Technology',
    'Investment',
    'Digital',
    'Economy',
    'Finance',
    'Startup'
  ];
}

// Search suggestions (basic implementation)
export async function getSearchSuggestions(query: string): Promise<string[]> {
  if (!query || query.trim().length < 2) {
    return [];
  }

  try {
    const response = await fetch(`/api/search-suggestions?q=${encodeURIComponent(query.trim())}`);
    if (!response.ok) {
      // Fallback to popular terms if API fails
      return getPopularSearchTerms();
    }

    const suggestions = await response.json();
    return suggestions.suggestions || [];
  } catch (error) {
    console.error('Suggestions error:', error);
    // Fallback to popular terms
    return getPopularSearchTerms();
  }
}
import { NextRequest, NextResponse } from 'next/server';
import { contentService } from '@/lib/content-service';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    if (!query || query.trim().length < 2) {
      return NextResponse.json({
        suggestions: []
      });
    }

    const allArticles = await contentService.getArticles();
    const cleanQuery = query.toLowerCase().trim();
    const suggestions = new Set<string>();

    // Extract suggestions from titles
    allArticles.forEach(article => {
      const title = article.title.toLowerCase();
      if (title.includes(cleanQuery) && title !== cleanQuery) {
        // Extract words that contain the query
        const words = title.split(/\s+/);
        words.forEach(word => {
          if (word.includes(cleanQuery) && word.length > cleanQuery.length) {
            suggestions.add(word);
          }
        });
      }
    });

    // Extract from tags
    allArticles.forEach(article => {
      article.tags.forEach(tag => {
        const tagLower = tag.toLowerCase();
        if (tagLower.includes(cleanQuery) && tagLower !== cleanQuery) {
          suggestions.add(tag);
        }
      });
    });

    // Extract from categories
    const categories = new Set(allArticles.map(article => article.category.toLowerCase()));
    categories.forEach(category => {
      if (category.includes(cleanQuery) && category !== cleanQuery) {
        suggestions.add(category);
      }
    });

    return NextResponse.json({
      suggestions: Array.from(suggestions).slice(0, 8)
    });
  } catch (error) {
    console.error('Search suggestions API error:', error);
    return NextResponse.json(
      { error: 'Suggestions failed' },
      { status: 500 }
    );
  }
}
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CategoryPill } from './category-pill';
import { AuthorBio } from './author-bio';
import { cn } from '@/lib/utils';
import { Article } from '@/types/content';

interface FeaturedArticleProps {
  article: Article;
  variant?: 'hero' | 'large' | 'sidebar';
  showAuthor?: boolean;
  showExcerpt?: boolean;
  className?: string;
}

export function FeaturedArticle({
  article,
  variant = 'hero',
  showAuthor = true,
  showExcerpt = true,
  className
}: FeaturedArticleProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (variant === 'sidebar') {
    return (
      <div className={cn('space-y-4', className)}>
        <Link href={`/post/${article.slug}`} className="block group">
          {article.image && (
            <div className="relative w-full h-32 overflow-hidden rounded-lg mb-3">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          )}
          <CategoryPill
            category={article.category}
            subcategory={article.subcategory}
            variant="small"
            className="mb-2"
            interactive={false} // Prevent nested anchor tags
          />
          <h3 className="font-serif text-lg font-bold line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
          {showExcerpt && (
            <p className="text-muted-foreground text-sm line-clamp-2 mt-2">
              {article.excerpt}
            </p>
          )}
          <div className="flex items-center space-x-3 mt-3 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Calendar className="h-3 w-3" />
              <span>{formatDate(article.publishedAt)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-3 w-3" />
              <span>{article.readingTime} min</span>
            </div>
          </div>
        </Link>
      </div>
    );
  }

  if (variant === 'large') {
    return (
      <div className={cn('space-y-6', className)}>
        <Link href={`/post/${article.slug}`} className="block group">
          {article.image && (
            <div className="relative w-full h-96 overflow-hidden rounded-xl">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <CategoryPill
                  category={article.category}
                  subcategory={article.subcategory}
                  variant="large"
                  className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 mb-4"
                  interactive={false} // Prevent nested anchor tags
                />
                <h1 className="font-serif text-3xl sm:text-4xl font-bold line-clamp-3 mb-4 group-hover:text-white/90 transition-colors">
                  {article.title}
                </h1>
                {showExcerpt && (
                  <p className="text-white/80 text-lg line-clamp-2 mb-6">
                    {article.excerpt}
                  </p>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-white/70">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(article.publishedAt)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{article.readingTime} min read</span>
                    </div>
                  </div>
                  <Button variant="secondary" size="sm" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Link>
        {showAuthor && article.author && (
          <AuthorBio 
            author={{
              name: article.author,
              slug: article.authorSlug,
              bio: '',
              role: 'Author',
              joinedDate: new Date().toISOString().split('T')[0],
            }}
            variant="compact"
          />
        )}
      </div>
    );
  }

  // Hero variant
  return (
    <div className={cn('space-y-8', className)}>
      <Link href={`/post/${article.slug}`} className="block group">
        <article className="relative">
          {article.image && (
            <div className="relative w-full h-[60vh] min-h-[400px] overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 text-white">
                <div className="max-w-4xl mx-auto">
                  <CategoryPill
                    category={article.category}
                    subcategory={article.subcategory}
                    variant="large"
                    className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 mb-6"
                    interactive={false} // Prevent nested anchor tags
                  />
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 group-hover:text-white/90 transition-colors">
                    {article.title}
                  </h1>
                  {showExcerpt && (
                    <p className="text-white/80 text-xl lg:text-2xl line-clamp-3 mb-8 max-w-3xl">
                      {article.excerpt}
                    </p>
                  )}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center space-x-6 text-white/70">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-5 w-5" />
                        <span className="text-sm">{formatDate(article.publishedAt)}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-5 w-5" />
                        <span className="text-sm">{article.readingTime} min read</span>
                      </div>
                    </div>
                    <Button
                      size="lg"
                      className="bg-white text-black hover:bg-white/90 text-black font-medium"
                    >
                      Read Article
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </article>
      </Link>
      {showAuthor && article.author && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AuthorBio 
            author={{
              name: article.author,
              slug: article.authorSlug,
              bio: '',
              role: 'Author',
              joinedDate: new Date().toISOString().split('T')[0],
            }}
            variant="compact"
          />
        </div>
      )}
    </div>
  );
}
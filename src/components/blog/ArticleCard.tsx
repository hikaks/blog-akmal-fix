'use client'

// ArticleCard component for displaying blog articles

import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Clock, User, ArrowRight, Heart, MessageCircle, Bookmark } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { formatReadingTime, formatDate } from '@/lib/utils'
import { useAccessibility } from '@/components/providers/accessibility-provider'
import { ariaLabels } from '@/lib/accessibility'
import type { Article, Author } from '@/types/content'

interface ArticleCardProps {
  article: Article
  author?: Author
  variant?: 'default' | 'featured' | 'compact' | 'grid' | 'category'
  showAuthor?: boolean
  showDate?: boolean
  showReadingTime?: boolean
  showStats?: boolean
  className?: string
  priority?: boolean
}

export function ArticleCard({
  article,
  author,
  variant = 'default',
  showAuthor = true,
  showDate = true,
  showReadingTime = true,
  showStats = true,
  className,
  priority = false
}: ArticleCardProps) {
  const isFeatured = variant === 'featured'
  const isCompact = variant === 'compact'
  const isGrid = variant === 'grid'
  const isCategory = variant === 'category'
  const { announceToScreenReader } = useAccessibility()

  const handleBookmark = (event: React.MouseEvent) => {
    event.preventDefault()
    announceToScreenReader('Article bookmarked')
    // Handle bookmark logic
  }

  const handleLike = (event: React.MouseEvent) => {
    event.preventDefault()
    announceToScreenReader('Article liked')
    // Handle like logic
  }

  const handleShare = (event: React.MouseEvent) => {
    event.preventDefault()
    announceToScreenReader('Share options opened')
    // Handle share logic
  }

  const cardContent = (
    <Card 
      className={cn(
        'group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2',
        isFeatured && 'md:col-span-2 md:row-span-2',
        isCompact && 'flex flex-row gap-4 p-4',
        isGrid && 'h-full',
        isCategory && 'border-0 shadow-sm hover:shadow-md bg-card/50 backdrop-blur-sm',
        className
      )}
      role="article"
      aria-labelledby={`article-title-${article.slug}`}
      aria-describedby={`article-meta-${article.slug}`}
    >
      {/* Image */}
      {(article.coverImage || isCategory) && (
        <div className={cn(
          'relative overflow-hidden',
          isFeatured ? 'md:h-64 h-48' : isCompact ? 'w-24 h-24 rounded-lg flex-shrink-0' : isCategory ? 'h-32' : 'h-48',
          isGrid && 'h-40'
        )}>
          {(article.coverImage || article.image) ? (
            <Image
              src={article.coverImage || article.image!}
              alt={article.title}
              fill
              className={cn(
                'object-cover transition-transform duration-300 group-hover:scale-105',
                isCompact && 'rounded-lg'
              )}
              priority={priority}
              sizes={isFeatured ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 33vw'}
            />
          ) : (
            // Placeholder image for category cards without cover image
            <div className={cn(
              'w-full h-full bg-gradient-to-br from-muted/50 to-muted flex items-center justify-center',
              isCompact && 'rounded-lg'
            )}>
              <div className="text-center p-4">
                <div className="w-8 h-8 mx-auto mb-2 bg-muted-foreground/20 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-xs text-muted-foreground">No Image</p>
              </div>
            </div>
          )}
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Category and Subcategory badges on image */}
          {!isCategory && article.category && (
            <div className="absolute top-3 left-3">
              <Badge 
                variant="secondary" 
                className="bg-white/90 backdrop-blur-sm text-xs font-medium"
                aria-label={`Category: ${article.category}`}
              >
                {article.category}
              </Badge>
            </div>
          )}

          {/* Reading time badge */}
          {showReadingTime && article.readingTime && !isCategory && (
            <div className="absolute top-3 right-3">
              <Badge 
                variant="outline" 
                className="bg-white/90 backdrop-blur-sm text-xs"
                aria-label={`Reading time: ${article.readingTime} minutes`}
              >
                <Clock className="w-3 h-3 mr-1" aria-hidden="true" />
                {article.readingTime} min
              </Badge>
            </div>
          )}
        </div>
      )}

      <CardContent className={cn(
        'p-4 flex flex-col flex-1',
        isCompact && 'p-0 flex-1',
        isGrid && 'p-4',
        isCategory && 'p-4 space-y-2'
      )}>
        {/* Category and Subcategory */}
        {isCategory && (article.category || article.subcategory) && (
          <div className="flex items-center gap-2 mb-2">
            {article.category && (
              <Badge 
                variant="secondary" 
                className="text-xs font-medium px-2 py-0.5"
              >
                {article.category}
              </Badge>
            )}
            {article.subcategory && (
              <Badge 
                variant="outline" 
                className="text-xs px-2 py-0.5"
              >
                {article.subcategory}
              </Badge>
            )}
          </div>
        )}

        {/* Meta information */}
        <div 
          id={`article-meta-${article.slug}`}
          className={cn(
            'flex items-center gap-3 text-xs text-muted-foreground',
            isCategory ? 'text-xs mb-2' : 'mb-2'
          )}
          aria-label="Article metadata"
        >
          {showDate && article.publishedAt && (
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" aria-hidden="true" />
              <time dateTime={article.publishedAt}>
                {formatDate(article.publishedAt)}
              </time>
            </div>
          )}
          
          {showAuthor && (author || article.author) && (
            <>
              <span aria-hidden="true">•</span>
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" aria-hidden="true" />
                <span>{author?.name || article.author}</span>
              </div>
            </>
          )}

          {showReadingTime && article.readingTime && !article.coverImage && (
            <>
              <span aria-hidden="true">•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" aria-hidden="true" />
                <span>{article.readingTime} min read</span>
              </div>
            </>
          )}
        </div>

        {/* Title */}
        <h3 
          id={`article-title-${article.slug}`}
          className={cn(
            'font-semibold line-clamp-2 group-hover:text-primary transition-colors',
            isFeatured ? 'text-2xl md:text-3xl mb-2' : isCompact ? 'text-base mb-2' : isCategory ? 'text-base font-medium leading-tight mb-2' : 'text-lg mb-2'
          )}
        >
          {article.title}
        </h3>

        {/* Description */}
        {!isCompact && (article.description || article.excerpt) && (
          <p className={cn(
            'text-muted-foreground line-clamp-2',
            isFeatured ? 'text-base mb-4' : isCategory ? 'text-xs leading-relaxed' : 'text-sm mb-4'
          )}>
            {article.description || article.excerpt}
          </p>
        )}

        {/* Tags */}
        {article.tags && article.tags.length > 0 && !isCompact && !isCategory && (
          <div className="flex flex-wrap gap-1 mb-4" role="list" aria-label="Article tags">
            {article.tags.slice(0, 3).map((tag) => (
              <Badge 
                key={tag} 
                variant="outline" 
                className="text-xs"
                role="listitem"
              >
                {tag}
              </Badge>
            ))}
            {article.tags.length > 3 && (
              <Badge 
                variant="outline" 
                className="text-xs"
                aria-label={`Plus ${article.tags.length - 3} more tags`}
              >
                +{article.tags.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* Stats and actions */}
        <div className={cn(
          'flex items-center justify-between',
          isCategory ? 'mt-auto' : 'mt-auto'
        )}>
          {showStats && !isCategory && (
            <div className="flex items-center gap-4 text-xs text-muted-foreground" role="group" aria-label="Article statistics">
              {article.likes && (
                <button
                  className="flex items-center gap-1 hover:text-foreground transition-colors"
                  onClick={handleLike}
                  aria-label={`Like article, ${article.likes} likes`}
                >
                  <Heart className="w-3 h-3" aria-hidden="true" />
                  <span>{article.likes}</span>
                </button>
              )}
              {article.comments && (
                <div className="flex items-center gap-1" aria-label={`${article.comments} comments`}>
                  <MessageCircle className="w-3 h-3" aria-hidden="true" />
                  <span>{article.comments}</span>
                </div>
              )}
            </div>
          )}

          {!isCategory && (
            <div className="flex items-center gap-2" role="group" aria-label="Article actions">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={handleBookmark}
                aria-label={ariaLabels.article.bookmark}
              >
                <Bookmark className="w-4 h-4" />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={handleShare}
                aria-label={ariaLabels.article.share}
              >
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )

  if (article.slug) {
    return (
      <Link 
        href={`/post/${article.slug}`} 
        className="block focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded"
        aria-label={`Read article: ${article.title}`}
      >
        {cardContent}
      </Link>
    )
  }

  return cardContent
}

// Featured article card variant
export function FeaturedArticleCard({ article, author }: { article: Article; author?: Author }) {
  return (
    <ArticleCard
      article={article}
      author={author}
      variant="featured"
      priority
      className="border-2 border-primary/20"
    />
  )
}

// Compact article card for sidebars
export function CompactArticleCard({ article, author }: { article: Article; author?: Author }) {
  return (
    <ArticleCard
      article={article}
      author={author}
      variant="compact"
      showStats={false}
      showReadingTime={false}
    />
  )
}

// Grid article card for category pages
export function GridArticleCard({ article, author }: { article: Article; author?: Author }) {
  return (
    <ArticleCard
      article={article}
      author={author}
      variant="grid"
    />
  )
}

// Category article card - modern and compact
export function CategoryArticleCard({ article, author }: { article: Article; author?: Author }) {
  return (
    <ArticleCard
      article={article}
      author={author}
      variant="category"
      showStats={false}
      showReadingTime={true}
      showDate={true}
      showAuthor={true}
    />
  )
}
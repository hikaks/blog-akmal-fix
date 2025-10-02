import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Clock, User, ArrowLeft, Share2, Bookmark } from 'lucide-react'
import { getArticleBySlug, getAllArticles, getArticlesByCategory } from '@/lib/content'
import { getAuthorBySlug } from '@/lib/content'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ArticleCard } from '@/components/blog/ArticleCard'
import { MDXContent } from '@/components/mdx/MDXContent'
import type { Article, Author } from '@/types/content'

interface PostPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  const articles = getAllArticles()
  return articles.map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug)
  
  if (!article) {
    return {
      title: 'Article Not Found',
    }
  }

  const author = getAuthorBySlug(article.authorSlug)
  
  return {
    title: `${article.title} - Professional Blog`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: article.image ? [{ url: article.image }] : [],
      type: 'article',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      authors: [author?.name || article.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: article.image ? [article.image] : [],
    },
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug)
  
  if (!article) {
    notFound()
  }

  const author = getAuthorBySlug(article.authorSlug)
  const relatedArticles = getRelatedArticles(article, 3)

  return (
    <div className="min-h-screen bg-background">
      {/* Article Header */}
      <div className="bg-muted/30 border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/" className="flex items-center gap-1">
                  <ArrowLeft className="w-4 h-4" />
                  Home
                </Link>
              </Button>
              <span>/</span>
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/category/${article.category}`}>
                  {article.category.split('-').map(word => 
                    word.charAt(0).toUpperCase() + word.slice(1)
                  ).join(' ')}
                </Link>
              </Button>
              {article.subcategory && (
                <>
                  <span>/</span>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/category/${article.category}/${article.subcategory}`}>
                      {article.subcategory.split('-').map(word => 
                        word.charAt(0).toUpperCase() + word.slice(1)
                      ).join(' ')}
                    </Link>
                  </Button>
                </>
              )}
            </nav>

            {/* Article Title */}
            <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              {article.title}
            </h1>

            {/* Article Meta */}
            <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
              {author && (
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 relative">
                    {author.avatar ? (
                      <Image
                        src={author.avatar}
                        alt={author.name}
                        fill
                        className="object-cover rounded-full"
                      />
                    ) : (
                      <div className="w-full h-full bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-primary">
                          {author.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  <Button variant="link" asChild className="p-0 h-auto text-primary">
                    <Link href={`/authors/${author.slug}`}>
                      {author.name}
                    </Link>
                  </Button>
                </div>
              )}
              
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <time dateTime={article.publishedAt}>
                  {new Date(article.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
              </div>
              
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{article.readingTime} min read</span>
              </div>
            </div>

            {/* Categories and Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              <Badge variant="secondary">
                {article.category.split('-').map(word => 
                  word.charAt(0).toUpperCase() + word.slice(1)
                ).join(' ')}
              </Badge>
              {article.subcategory && (
                <Badge variant="outline">
                  {article.subcategory.split('-').map(word => 
                    word.charAt(0).toUpperCase() + word.slice(1)
                  ).join(' ')}
                </Badge>
              )}
              {article.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Bookmark className="w-4 h-4 mr-2" />
                Save
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Featured Image */}
          {article.image && (
            <div className="mb-8">
              <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          )}

          {/* Article Excerpt */}
          <div className="mb-8">
            <p className="text-xl text-muted-foreground leading-relaxed font-serif italic">
              {article.excerpt}
            </p>
          </div>

          <Separator className="mb-8" />

          {/* MDX Content */}
          <div className="prose prose-lg max-w-none">
            <MDXContent content={article.content} />
          </div>

          {/* Article Footer */}
          <div className="mt-12 pt-8 border-t">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h3 className="font-semibold mb-2">Share this article</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Twitter</Button>
                  <Button variant="outline" size="sm">LinkedIn</Button>
                  <Button variant="outline" size="sm">Facebook</Button>
                  <Button variant="outline" size="sm">Copy Link</Button>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">
                {article.updatedAt && article.updatedAt !== article.publishedAt && (
                  <p>Updated {new Date(article.updatedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Author Bio Section */}
      {author && (
        <div className="bg-muted/30 border-y">
          <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
              <Card>
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-20 h-20 relative shrink-0">
                      {author.avatar ? (
                        <Image
                          src={author.avatar}
                          alt={author.name}
                          fill
                          className="object-cover rounded-xl"
                        />
                      ) : (
                        <div className="w-full h-full bg-primary/10 rounded-xl flex items-center justify-center">
                          <span className="text-2xl font-bold text-primary">
                            {author.name.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-semibold">{author.name}</h3>
                        {author.verified && (
                          <Badge variant="secondary">Verified</Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground mb-3">{author.role}</p>
                      <p className="text-sm leading-relaxed mb-4">{author.bio}</p>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/authors/${author.slug}`}>
                          View Profile
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-2">Related Articles</h2>
              <p className="text-muted-foreground">
                Discover more insights similar to this article
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((relatedArticle) => (
                <ArticleCard
                  key={relatedArticle.slug}
                  article={relatedArticle}
                  author={getAuthorBySlug(relatedArticle.authorSlug)}
                  showAuthor={true}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function getRelatedArticles(currentArticle: Article, limit: number = 3): Article[] {
  const allArticles = getAllArticles()
  
  // Filter out current article
  const otherArticles = allArticles.filter(article => article.slug !== currentArticle.slug)
  
  // Prioritize articles in the same category
  const sameCategoryArticles = otherArticles.filter(article => 
    article.category === currentArticle.category
  )
  
  // If we have enough articles in the same category, use them
  if (sameCategoryArticles.length >= limit) {
    return sameCategoryArticles.slice(0, limit)
  }
  
  // Otherwise, mix category articles with recent articles
  const recentArticles = otherArticles
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit - sameCategoryArticles.length)
  
  return [...sameCategoryArticles, ...recentArticles].slice(0, limit)
}
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, MapPin, Twitter, Linkedin, Globe, Mail } from 'lucide-react'
import { getAuthorBySlug, getAllAuthors, getPostsByAuthor } from '@/lib/content'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArticleCard } from '@/components/blog/ArticleCard'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { MainLayout } from '@/components/layout/main-layout'
import type { Author, Post } from '@/types/content'

interface AuthorPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  const authors = await getAllAuthors()
  return authors.map((author) => ({
    slug: author.slug,
  }))
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug)

  if (!author) {
    return {
      title: 'Author Not Found',
    }
  }

  const bioDescription = author.bio ? author.bio.substring(0, 160) : 'Expert insights and analysis'

  return {
    title: `${author.name} - Professional Blog`,
    description: `Read articles by ${author.name}, ${author.role || 'Contributor'}. ${bioDescription}...`,
    openGraph: {
      title: `${author.name} - Professional Blog`,
      description: `Read articles by ${author.name}, ${author.role || 'Contributor'}. ${bioDescription}...`,
      images: author.avatar ? [{ url: author.avatar }] : [],
      type: 'profile',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${author.name} - Professional Blog`,
      description: `Read articles by ${author.name}, ${author.role || 'Contributor'}. ${bioDescription}...`,
    },
  }
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(slug) || []

  return (
    <MainLayout>
      {/* Author Header */}
      <div className="bg-muted/30 border-b">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
              {/* Author Avatar */}
              <div className="relative">
                <div className="w-32 h-32 md:w-40 md:h-40 relative">
                  {author.avatar ? (
                    <Image
                      src={author.avatar}
                      alt={author.name}
                      fill
                      className="object-cover rounded-2xl"
                      priority
                    />
                  ) : (
                    <div className="w-full h-full bg-primary/10 rounded-2xl flex items-center justify-center">
                      <span className="text-4xl font-bold text-primary">
                        {author.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>
                {author.verified && (
                  <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-1">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Author Info */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                  <h1 className="text-3xl md:text-4xl font-bold">{author.name}</h1>
                  {author.verified && (
                    <Badge variant="secondary" className="w-fit">
                      Verified Author
                    </Badge>
                  )}
                </div>

                <p className="text-xl text-muted-foreground mb-4">{author.role}</p>

                <p className="text-base leading-relaxed mb-6 max-w-2xl">
                  {author.bio}
                </p>

                {/* Author Meta */}
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6 justify-center md:justify-start">
                  {author.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{author.location}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>Joined {author.joinedDate ? new Date(author.joinedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Unknown'}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-medium">{posts.length}</span>
                    <span>Articles</span>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                  {author.email && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={`mailto:${author.email}`}>
                        <Mail className="w-4 h-4 mr-2" />
                        Contact
                      </a>
                    </Button>
                  )}
                  {author.twitter && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={`https://twitter.com/${author.twitter}`} target="_blank" rel="noopener noreferrer">
                        <Twitter className="w-4 h-4 mr-2" />
                        Twitter
                      </a>
                    </Button>
                  )}
                  {author.linkedin && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={author.linkedin} target="_blank" rel="noopener noreferrer">
                        <Linkedin className="w-4 h-4 mr-2" />
                        LinkedIn
                      </a>
                    </Button>
                  )}
                  {author.website && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={author.website} target="_blank" rel="noopener noreferrer">
                        <Globe className="w-4 h-4 mr-2" />
                        Website
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Author Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-primary mb-1">{posts.length}</div>
                <div className="text-sm text-muted-foreground">Articles</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  {posts.reduce((acc, post) => acc + (post.readingTime || 5), 0)} min
                </div>
                <div className="text-sm text-muted-foreground">Total Read Time</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  {new Set(posts.map(post => post.category)).size}
                </div>
                <div className="text-sm text-muted-foreground">Categories</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  {author.joinedDate ? Math.ceil((Date.now() - new Date(author.joinedDate).getTime()) / (1000 * 60 * 60 * 24 * 30)) : 0}
                </div>
                <div className="text-sm text-muted-foreground">Months Active</div>
              </CardContent>
            </Card>
          </div>

          {/* Articles Section */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold mb-2">Articles by {author.name}</h2>
                <p className="text-muted-foreground">
                  Explore insights and expertise from {author.name.split(' ')[0]}
                </p>
              </div>
              <div className="text-sm text-muted-foreground">
                {posts.length} {posts.length === 1 ? 'article' : 'articles'}
              </div>
            </div>

            {posts.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {posts.filter(post => post && post.slug).map((post) => (
                  <ArticleCard
                    key={post.slug}
                    article={post}
                    author={author}
                    showAuthor={false}
                  />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <div className="max-w-md mx-auto">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calendar className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">No Articles Yet</h3>
                    <p className="text-muted-foreground mb-6">
                      {author.name} hasn't published any articles yet. Check back soon for their latest insights!
                    </p>
                    <Button variant="outline" asChild>
                      <Link href="/">Browse Other Articles</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Newsletter CTA */}
          {posts.length > 0 && (
            <div className="mt-16">
              <Separator className="mb-8" />
              <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
                <CardContent className="p-8 text-center">
                  <h3 className="text-xl font-semibold mb-2">Stay Updated</h3>
                  <p className="text-muted-foreground mb-4">
                    Get notified when {author.name} publishes new articles
                  </p>
                  <Button asChild>
                    <Link href="#newsletter">Subscribe to Newsletter</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  )
}
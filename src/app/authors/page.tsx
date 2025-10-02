import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getAllAuthors } from '@/lib/content'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Users, Calendar, MapPin } from 'lucide-react'
import { MainLayout } from '@/components/layout/main-layout'
import type { Author } from '@/types/content'

export const metadata: Metadata = {
  title: 'Authors - Professional Blog',
  description: 'Meet our team of expert authors and contributors. Discover insights from industry leaders and subject matter experts.',
  openGraph: {
    title: 'Authors - Professional Blog',
    description: 'Meet our team of expert authors and contributors. Discover insights from industry leaders and subject matter experts.',
    type: 'website',
  },
}

export default async function AuthorsPage() {
  const authors = await getAllAuthors()

  return (
    <MainLayout>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-muted/30 border-b">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-primary mr-3" />
                <h1 className="text-4xl md:text-5xl font-bold">Meet Our Authors</h1>
              </div>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Discover insights from our team of expert contributors, industry leaders, and subject matter experts.
              </p>
              <div className="flex flex-wrap gap-4 justify-center text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <span className="font-medium text-foreground">{authors.length}</span>
                  <span>Expert Authors</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>Weekly Publications</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>Global Perspectives</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Authors Grid */}
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {authors.map((author) => (
                <AuthorCard key={author.slug} author={author} />
              ))}
            </div>

            {authors.length === 0 && (
              <Card>
                <CardContent className="p-12 text-center">
                  <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Authors Found</h3>
                  <p className="text-muted-foreground">
                    Our team of authors is being assembled. Check back soon!
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-muted/30 border-t">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Are you an expert in your field? We're always looking for talented contributors to share their insights.
              </p>
              <Button size="lg" asChild>
                <Link href="/contact">Become an Author</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

interface AuthorCardProps {
  author: Author
}

function AuthorCard({ author }: AuthorCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          {/* Author Avatar */}
          <div className="relative shrink-0">
            <div className="w-16 h-16 relative">
              {author.avatar ? (
                <Image
                  src={author.avatar}
                  alt={author.name}
                  fill
                  className="object-cover rounded-xl"
                />
              ) : (
                <div className="w-full h-full bg-primary/10 rounded-xl flex items-center justify-center">
                  <span className="text-xl font-bold text-primary">
                    {author.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
            {author.verified && (
              <div className="absolute -bottom-1 -right-1 bg-primary text-primary-foreground rounded-full p-0.5">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>

          {/* Author Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-lg group-hover:text-primary transition-colors truncate">
                {author.name}
              </h3>
              {author.verified && (
                <Badge variant="secondary" className="text-xs">
                  Verified
                </Badge>
              )}
            </div>
            
            <p className="text-sm text-muted-foreground mb-3">{author.role}</p>
            
            <p className="text-sm line-clamp-3 mb-4 leading-relaxed">
              {author.bio}
            </p>

            {/* Meta Info */}
            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
              {author.location && (
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{author.location}</span>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>Since {new Date(author.joinedDate).getFullYear()}</span>
              </div>
            </div>

            {/* View Profile Button */}
            <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors" asChild>
              <Link href={`/authors/${author.slug}`}>
                View Profile
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
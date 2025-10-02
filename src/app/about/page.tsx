import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  Users,
  Award,
  Target,
  Globe,
  BookOpen,
  TrendingUp,
  Mail,
  MapPin,
  Phone,
  CheckCircle
} from 'lucide-react'
import { getAllAuthors } from '@/lib/content'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { MainLayout } from '@/components/layout/main-layout'
import type { Author } from '@/types/content'

export const metadata: Metadata = {
  title: 'About Us - Professional Blog',
  description: 'Learn about our mission, values, and the team behind Professional Blog. Discover our commitment to quality journalism and expert insights.',
  openGraph: {
    title: 'About Us - Professional Blog',
    description: 'Learn about our mission, values, and the team behind Professional Blog. Discover our commitment to quality journalism and expert insights.',
    type: 'website',
  },
}

export default async function AboutPage() {
  const authors = await getAllAuthors()

  return (
    <MainLayout>
      <div className="bg-background">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 border-b">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                About Professional Blog
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                We are dedicated to delivering high-quality, insightful content that
                informs, inspires, and engages our readers across technology, politics,
                business, science, and culture.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/authors">Meet Our Team</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Values */}
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid gap-12 md:grid-cols-2">
              {/* Mission */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Target className="w-8 h-8 text-primary" />
                  <h2 className="text-3xl font-bold">Our Mission</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  To provide readers with accurate, insightful, and engaging content that
                  helps them understand the complex world we live in. We believe in the
                  power of quality journalism to inform, educate, and inspire positive change.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">Accuracy First</h3>
                      <p className="text-sm text-muted-foreground">
                        Every article is thoroughly fact-checked and reviewed by experts
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">Expert Insights</h3>
                      <p className="text-sm text-muted-foreground">
                        Our authors are industry leaders with deep domain expertise
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">Reader Focus</h3>
                      <p className="text-sm text-muted-foreground">
                        We create content that addresses our readers' needs and interests
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Values */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Award className="w-8 h-8 text-primary" />
                  <h2 className="text-3xl font-bold">Our Values</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Our core values guide everything we do, from the topics we cover to
                  the way we engage with our community and partners.
                </p>
                <div className="grid gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2">Integrity</h3>
                      <p className="text-sm text-muted-foreground">
                        We maintain the highest standards of journalistic ethics and transparency
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2">Excellence</h3>
                      <p className="text-sm text-muted-foreground">
                        We strive for excellence in every piece of content we produce
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2">Innovation</h3>
                      <p className="text-sm text-muted-foreground">
                        We embrace new technologies and storytelling methods to better serve our readers
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-muted/30 border-y">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-6xl mx-auto">
              <div className="grid gap-8 md:grid-cols-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">50+</div>
                  <div className="text-sm text-muted-foreground">Expert Authors</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">1000+</div>
                  <div className="text-sm text-muted-foreground">Articles Published</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">2M+</div>
                  <div className="text-sm text-muted-foreground">Monthly Readers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">15+</div>
                  <div className="text-sm text-muted-foreground">Content Categories</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Users className="w-8 h-8 text-primary" />
                <h2 className="text-3xl font-bold">Our Leadership Team</h2>
              </div>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Meet the talented individuals who bring their expertise and passion
                to create the content you love.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {authors.slice(0, 6).map((author) => (
                <TeamMemberCard key={author.slug} author={author} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" size="lg" asChild>
                <Link href="/authors">View All Authors</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Content Categories */}
        <div className="bg-muted/30 border-y">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <BookOpen className="w-8 h-8 text-primary" />
                  <h2 className="text-3xl font-bold">Content Categories</h2>
                </div>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  We cover a wide range of topics to keep you informed and engaged.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[
                  { name: 'Technology', icon: Globe, description: 'Latest in AI, software, and digital innovation' },
                  { name: 'Politics', icon: Target, description: 'In-depth analysis of political developments' },
                  { name: 'Business', icon: TrendingUp, description: 'Market insights and business strategies' },
                  { name: 'Science', icon: BookOpen, description: 'Breakthroughs in scientific research' },
                  { name: 'Culture', icon: Users, description: 'Arts, entertainment, and cultural trends' },
                  { name: 'Health', icon: Award, description: 'Wellness tips and medical breakthroughs' },
                ].map((category) => (
                  <Card key={category.name} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <category.icon className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="font-semibold">{category.name}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">
                        {category.description}
                      </p>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/category/${category.name.toLowerCase()}`}>
                          Explore Articles
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
              <p className="text-lg text-muted-foreground">
                We'd love to hear from you. Whether you have feedback, questions,
                or want to contribute to our platform.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <Card>
                <CardContent className="p-6 text-center">
                  <Mail className="w-8 h-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Email Us</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Send us a message anytime
                  </p>
                  <a href="mailto:contact@professionalblog.com" className="text-primary hover:underline">
                    contact@professionalblog.com
                  </a>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <Phone className="w-8 h-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Call Us</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Mon-Fri from 9am to 6pm EST
                  </p>
                  <a href="tel:+1-555-0123" className="text-primary hover:underline">
                    +1 (555) 0123
                  </a>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <MapPin className="w-8 h-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Visit Us</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Come say hello at our office
                  </p>
                  <p className="text-primary">
                    123 Blog Street, New York, NY 10001
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-12">
              <Button size="lg" asChild>
                <Link href="/contact">Contact Form</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

interface TeamMemberCardProps {
  author: Author
}

function TeamMemberCard({ author }: TeamMemberCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300">
      <CardContent className="p-6">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto relative mb-4">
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
          
          <div className="flex items-center justify-center gap-2 mb-2">
            <h3 className="font-semibold text-lg">{author.name}</h3>
            {author.verified && (
              <Badge variant="secondary" className="text-xs">
                Verified
              </Badge>
            )}
          </div>
          
          <p className="text-sm text-muted-foreground mb-3">{author.role}</p>
          
          <p className="text-sm leading-relaxed mb-4 line-clamp-3">
            {author.bio}
          </p>
          
          <Button variant="outline" size="sm" asChild className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            <Link href={`/authors/${author.slug}`}>
              View Profile
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
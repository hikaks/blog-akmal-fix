import { Metadata } from 'next'
import { Article, Author, Category } from '@/types/content'

interface SEOConfig {
  siteName: string
  siteUrl: string
  defaultTitle: string
  defaultDescription: string
  twitterHandle?: string
  author: string
  keywords: string[]
}

const seoConfig: SEOConfig = {
  siteName: 'Professional Blog',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://professionalblog.com',
  defaultTitle: 'Professional Blog - Expert Insights & Analysis',
  defaultDescription: 'Discover expert insights, in-depth analysis, and thought-provoking content from industry leaders across technology, politics, business, science, and culture.',
  twitterHandle: '@professionalblog',
  author: 'Professional Blog Team',
  keywords: [
    'technology',
    'politics',
    'business',
    'science',
    'culture',
    'news',
    'analysis',
    'insights',
    'expert',
    'professional'
  ]
}

export function generateBaseMetadata(): Metadata {
  return {
    metadataBase: new URL(seoConfig.siteUrl),
    title: {
      default: seoConfig.defaultTitle,
      template: `%s | ${seoConfig.siteName}`
    },
    description: seoConfig.defaultDescription,
    keywords: seoConfig.keywords,
    authors: [{ name: seoConfig.author }],
    creator: seoConfig.author,
    publisher: seoConfig.siteName,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: seoConfig.siteUrl,
      title: seoConfig.defaultTitle,
      description: seoConfig.defaultDescription,
      siteName: seoConfig.siteName,
    },
    twitter: {
      card: 'summary_large_image',
      site: seoConfig.twitterHandle,
      creator: seoConfig.twitterHandle,
      title: seoConfig.defaultTitle,
      description: seoConfig.defaultDescription,
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      yandex: process.env.YANDEX_VERIFICATION,
      yahoo: process.env.YAHOO_SITE_VERIFICATION,
    },
  }
}

export function generateArticleMetadata(article: Article, author?: Author): Metadata {
  const title = article.title
  const description = article.excerpt
  const url = `${seoConfig.siteUrl}/post/${article.slug}`
  const keywords = [
    ...seoConfig.keywords,
    ...article.tags,
    article.category,
    article.subcategory || '',
  ].filter(Boolean)

  const metadata: Metadata = {
    title,
    description,
    keywords,
    authors: [{ name: author?.name || article.author }],
    creator: author?.name || article.author,
    publishTime: article.publishedAt,
    modifiedTime: article.updatedAt || article.publishedAt,
    openGraph: {
      type: 'article',
      title,
      description,
      url,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      authors: [author?.name || article.author],
      section: article.category,
      tags: article.tags,
      images: article.image ? [
        {
          url: article.image,
          width: 1200,
          height: 630,
          alt: article.title,
        }
      ] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: article.image ? [article.image] : [],
    },
  }

  // Add structured data for article
  const structuredData = generateArticleStructuredData(article, author)
  metadata.other = {
    'application/ld+json': JSON.stringify(structuredData),
  }

  return metadata
}

export function generateAuthorMetadata(author: Author): Metadata {
  const title = `${author.name} - Professional Blog`
  const description = `Read articles by ${author.name}, ${author.role}. ${author.bio.substring(0, 160)}...`
  const url = `${seoConfig.siteUrl}/authors/${author.slug}`

  return {
    title,
    description,
    openGraph: {
      type: 'profile',
      title,
      description,
      url,
      images: author.avatar ? [
        {
          url: author.avatar,
          width: 400,
          height: 400,
          alt: author.name,
        }
      ] : [],
    },
    twitter: {
      card: 'summary',
      title,
      description,
      images: author.avatar ? [author.avatar] : [],
    },
  }
}

export function generateCategoryMetadata(category: Category, subcategory?: string): Metadata {
  const categoryName = subcategory?.name || category.name
  const title = `${categoryName} - Professional Blog`
  const description = subcategory 
    ? `Explore ${subcategory.name.toLowerCase()} articles and insights in ${category.name.toLowerCase()}. ${subcategory.description}`
    : `Explore ${category.name.toLowerCase()} articles and insights. ${category.description}`
  const url = subcategory 
    ? `${seoConfig.siteUrl}/category/${category.slug}/${subcategory.slug}`
    : `${seoConfig.siteUrl}/category/${category.slug}`

  return {
    title,
    description,
    openGraph: {
      type: 'website',
      title,
      description,
      url,
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  }
}

export function generatePageMetadata(
  title: string, 
  description: string, 
  path: string,
  additionalData?: {
    keywords?: string[]
    image?: string
    type?: 'website' | 'article' | 'profile'
  }
): Metadata {
  const url = `${seoConfig.siteUrl}${path}`
  const keywords = [
    ...seoConfig.keywords,
    ...(additionalData?.keywords || [])
  ]

  return {
    title,
    description,
    keywords,
    openGraph: {
      type: additionalData?.type || 'website',
      title,
      description,
      url,
      images: additionalData?.image ? [
        {
          url: additionalData.image,
          width: 1200,
          height: 630,
          alt: title,
        }
      ] : [],
    },
    twitter: {
      card: additionalData?.image ? 'summary_large_image' : 'summary',
      title,
      description,
      images: additionalData?.image ? [additionalData.image] : [],
    },
  }
}

// Structured Data Generation
export function generateArticleStructuredData(article: Article, author?: Author) {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.excerpt,
    image: article.image ? [
      {
        '@type': 'ImageObject',
        url: article.image,
        width: 1200,
        height: 630,
      }
    ] : [],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: author ? {
      '@type': 'Person',
      name: author.name,
      url: `${seoConfig.siteUrl}/authors/${author.slug}`,
      image: author.avatar ? {
        '@type': 'ImageObject',
        url: author.avatar,
        width: 400,
        height: 400,
      } : undefined,
      jobTitle: author.role,
      description: author.bio,
    } : {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: seoConfig.siteName,
      url: seoConfig.siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${seoConfig.siteUrl}/images/logo.png`,
        width: 600,
        height: 60,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${seoConfig.siteUrl}/post/${article.slug}`,
    },
    articleSection: article.category,
    keywords: article.tags.join(', '),
    wordCount: Math.ceil(article.readingTime * 200), // Average reading speed
  }
}

export function generateAuthorStructuredData(author: Author) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: author.name,
    url: `${seoConfig.siteUrl}/authors/${author.slug}`,
    image: author.avatar ? {
      '@type': 'ImageObject',
      url: author.avatar,
      width: 400,
      height: 400,
    } : undefined,
    jobTitle: author.role,
    description: author.bio,
    worksFor: {
      '@type': 'Organization',
      name: seoConfig.siteName,
      url: seoConfig.siteUrl,
    },
    sameAs: [
      author.twitter && `https://twitter.com/${author.twitter}`,
      author.linkedin,
      author.website,
    ].filter(Boolean),
  }
}

export function generateOrganizationStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: seoConfig.siteName,
    url: seoConfig.siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${seoConfig.siteUrl}/images/logo.png`,
      width: 600,
      height: 60,
    },
    description: seoConfig.defaultDescription,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'contact@professionalblog.com',
      availableLanguage: ['English'],
    },
    sameAs: [
      `https://twitter.com/${seoConfig.twitterHandle}`,
      'https://linkedin.com/company/professionalblog',
      'https://facebook.com/professionalblog',
    ],
  }
}

export function generateBreadcrumbStructuredData(breadcrumbs: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  }
}

export function generateWebsiteStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: seoConfig.siteName,
    url: seoConfig.siteUrl,
    description: seoConfig.defaultDescription,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${seoConfig.siteUrl}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
    publisher: {
      '@type': 'Organization',
      name: seoConfig.siteName,
      url: seoConfig.siteUrl,
    },
  }
}

export { seoConfig }
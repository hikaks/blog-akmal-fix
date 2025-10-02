import { getAllArticles, getAllAuthors, getAllCategories } from '@/lib/content'
import { seoConfig } from './metadata'

interface SitemapEntry {
  url: string
  lastModified?: string
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  priority?: number
}

export async function generateSitemap(): Promise<string> {
  const [articles, authors, categories] = await Promise.all([
    getAllArticles(),
    getAllAuthors(),
    getAllCategories(),
  ])

  const entries: SitemapEntry[] = [
    // Static pages
    {
      url: seoConfig.siteUrl,
      lastModified: new Date().toISOString(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${seoConfig.siteUrl}/about`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${seoConfig.siteUrl}/authors`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${seoConfig.siteUrl}/category`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ]

  // Article pages
  articles.forEach(article => {
    entries.push({
      url: `${seoConfig.siteUrl}/post/${article.slug}`,
      lastModified: article.updatedAt || article.publishedAt,
      changeFrequency: 'weekly',
      priority: 0.9,
    })
  })

  // Author pages
  authors.forEach(author => {
    entries.push({
      url: `${seoConfig.siteUrl}/authors/${author.slug}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly',
      priority: 0.7,
    })
  })

  // Category pages
  categories.forEach(category => {
    entries.push({
      url: `${seoConfig.siteUrl}/category/${category.slug}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly',
      priority: 0.8,
    })

    // Subcategory pages
    category.subcategories?.forEach(subcategory => {
      entries.push({
        url: `${seoConfig.siteUrl}/category/${category.slug}/${subcategory.slug}`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'weekly',
        priority: 0.7,
      })
    })
  })

  // Generate XML sitemap
  const xmlEntries = entries.map(entry => {
    const xml: string[] = []
    xml.push('  <url>')
    xml.push(`    <loc>${entry.url}</loc>`)
    
    if (entry.lastModified) {
      xml.push(`    <lastmod>${entry.lastModified}</lastmod>`)
    }
    
    if (entry.changeFrequency) {
      xml.push(`    <changefreq>${entry.changeFrequency}</changefreq>`)
    }
    
    if (entry.priority !== undefined) {
      xml.push(`    <priority>${entry.priority.toFixed(1)}</priority>`)
    }
    
    xml.push('  </url>')
    return xml.join('\n')
  })

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlEntries.join('\n')}
</urlset>`
}

export async function generateRobotsTxt(): Promise<string> {
  const sitemapUrl = `${seoConfig.siteUrl}/sitemap.xml`
  
  return `User-agent: *
Allow: /

# Block common non-content paths
Disallow: /api/
Disallow: /_next/
Disallow: /admin/
Disallow: /*.json$

# Allow search engines to crawl everything else
Allow: /

Sitemap: ${sitemapUrl}`
}

// Additional SEO utilities
export function generateCanonicalUrl(path: string): string {
  return `${seoConfig.siteUrl}${path}`
}

export function generateAlternateUrls(path: string, locales: string[] = ['en']): Array<{ lang: string; url: string }> {
  return locales.map(locale => ({
    lang: locale,
    url: `${seoConfig.siteUrl}${path}`,
  }))
}

export function generateHrefLangLinks(path: string, locales: string[] = ['en']): string[] {
  return locales.map(locale => {
    const url = `${seoConfig.siteUrl}${path}`
    return `<link rel="alternate" hreflang="${locale}" href="${url}" />`
  })
}

export function generateJsonLd(structuredData: object): string {
  return `<script type="application/ld+json">
${JSON.stringify(structuredData, null, 2)}
</script>`
}

// SEO validation utilities
export function validateSeoMetadata(metadata: {
  title?: string
  description?: string
  image?: string
  url?: string
}): { isValid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!metadata.title || metadata.title.length < 30) {
    errors.push('Title should be at least 30 characters long')
  }

  if (metadata.title && metadata.title.length > 60) {
    errors.push('Title should not exceed 60 characters for optimal display')
  }

  if (!metadata.description || metadata.description.length < 120) {
    errors.push('Description should be at least 120 characters long')
  }

  if (metadata.description && metadata.description.length > 160) {
    errors.push('Description should not exceed 160 characters for optimal display')
  }

  if (metadata.image && !isValidUrl(metadata.image)) {
    errors.push('Image URL should be a valid absolute URL')
  }

  if (metadata.url && !isValidUrl(metadata.url)) {
    errors.push('URL should be a valid absolute URL')
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

function isValidUrl(string: string): boolean {
  try {
    new URL(string)
    return true
  } catch (_) {
    return false
  }
}

// Performance monitoring utilities
export function generateSeoReport() {
  return {
    timestamp: new Date().toISOString(),
    site: seoConfig.siteUrl,
    recommendations: [
      'Ensure all images have alt text',
      'Use descriptive page titles',
      'Include meta descriptions for all pages',
      'Implement proper heading structure',
      'Use semantic HTML5 elements',
      'Add structured data for rich snippets',
      'Optimize page load speed',
      'Ensure mobile responsiveness',
      'Use HTTPS protocol',
      'Create XML sitemap',
    ],
  }
}
'use client'

import { JsonLd } from './JsonLd'
import { CanonicalUrl } from './CanonicalUrl'
import { OpenGraph } from './OpenGraph'
import { TwitterCard } from './TwitterCard'
import { Head } from './Head'

interface SEOProps {
  title: string
  description: string
  path: string
  keywords?: string[]
  image?: string
  author?: string
  type?: 'website' | 'article' | 'profile'
  siteName?: string
  locale?: string
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
  section?: string
  tags?: string[]
  noindex?: boolean
  nofollow?: boolean
  structuredData?: object
  additionalMeta?: Array<{ name: string; content: string }>
}

export function SEO({
  title,
  description,
  path,
  keywords,
  image,
  author,
  type = 'website',
  siteName = 'Professional Blog',
  locale = 'en_US',
  publishedTime,
  modifiedTime,
  authors,
  section,
  tags,
  noindex = false,
  nofollow = false,
  structuredData,
  additionalMeta = [],
}: SEOProps) {
  return (
    <>
      <Head
        title={title}
        description={description}
        keywords={keywords}
        author={author}
        noindex={noindex}
        nofollow={nofollow}
      />
      
      <CanonicalUrl path={path} />
      
      <OpenGraph
        title={title}
        description={description}
        url={`${process.env.NEXT_PUBLIC_SITE_URL}${path}`}
        image={image}
        type={type}
        siteName={siteName}
        locale={locale}
        publishedTime={publishedTime}
        modifiedTime={modifiedTime}
        authors={authors}
        section={section}
        tags={tags}
      />
      
      <TwitterCard
        card={image ? 'summary_large_image' : 'summary'}
        site="@professionalblog"
        creator={author}
        title={title}
        description={description}
        image={image}
      />
      
      {structuredData && <JsonLd data={structuredData} />}
      
      {additionalMeta.map((meta, index) => (
        <meta key={index} name={meta.name} content={meta.content} />
      ))}
    </>
  )
}
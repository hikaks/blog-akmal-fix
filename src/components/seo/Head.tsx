import Head from 'next/head'

interface HeadProps {
  title: string
  description: string
  keywords?: string[]
  author?: string
  canonical?: string
  noindex?: boolean
  nofollow?: boolean
}

export function Head({
  title,
  description,
  keywords,
  author,
  canonical,
  noindex = false,
  nofollow = false,
}: HeadProps) {
  const robots = [noindex ? 'noindex' : 'index', nofollow ? 'nofollow' : 'follow']
    .filter(Boolean)
    .join(', ')

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords.join(', ')} />}
      {author && <meta name="author" content={author} />}
      {canonical && <link rel="canonical" href={canonical} />}
      <meta name="robots" content={robots} />
      <meta name="googlebot" content={robots} />
    </Head>
  )
}
import Head from 'next/head'
import { generateCanonicalUrl } from '@/lib/seo/sitemap'

interface CanonicalUrlProps {
  path: string
}

export function CanonicalUrl({ path }: CanonicalUrlProps) {
  const canonicalUrl = generateCanonicalUrl(path)

  return (
    <Head>
      <link rel="canonical" href={canonicalUrl} />
    </Head>
  )
}
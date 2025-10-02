import Head from 'next/head'

interface TwitterCardProps {
  card?: 'summary' | 'summary_large_image' | 'app' | 'player'
  site?: string
  creator?: string
  title: string
  description: string
  image?: string
}

export function TwitterCard({
  card = 'summary_large_image',
  site,
  creator,
  title,
  description,
  image,
}: TwitterCardProps) {
  return (
    <Head>
      <meta name="twitter:card" content={card} />
      {site && <meta name="twitter:site" content={site} />}
      {creator && <meta name="twitter:creator" content={creator} />}
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}
    </Head>
  )
}
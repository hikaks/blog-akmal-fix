import { generateSitemap } from '@/lib/seo/sitemap'

export async function GET() {
  const sitemap = await generateSitemap()
  
  return new Response(sitemap, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
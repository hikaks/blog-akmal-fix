import { generateRobotsTxt } from '@/lib/seo/sitemap'

export async function GET() {
  const robotsTxt = await generateRobotsTxt()
  
  return new Response(robotsTxt, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  })
}
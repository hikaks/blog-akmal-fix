import { NextResponse } from 'next/server'
import { getAllPosts } from '@/lib/posts'
import { siteConfig } from '@/lib/config'

export async function GET() {
  try {
    const posts = await getAllPosts()
    
    const rssXml = generateRSS(posts)
    
    return new NextResponse(rssXml, {
      status: 200,
      headers: {
        'Content-Type': 'application/rss+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    })
  } catch (error) {
    console.error('RSS生成失败:', error)
    return new NextResponse('RSS生成失败', { status: 500 })
  }
}

function generateRSS(posts: any[]) {
  const { url, title, description, author } = siteConfig
  
  const items = posts
    .filter(post => post.status === 'published')
    .map(post => {
      const postUrl = `${url}/blog/${post.slug}`
      const pubDate = new Date(post.publishedAt).toUTCString()
      
      return `
    <item>
      <title><![CDATA[${escapeXml(post.title)}]]></title>
      <description><![CDATA[${escapeXml(post.excerpt)}]]></description>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <pubDate>${pubDate}</pubDate>
      <author>${escapeXml(author.email)} (${escapeXml(author.name)})</author>
      <category><![CDATA[${escapeXml(post.category.name)}]]></category>
      ${post.tags.map(tag => `<category><![CDATA[${escapeXml(tag.name)}]]></category>`).join('\n      ')}
    </item>`
    }).join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" 
     xmlns:content="http://purl.org/rss/1.0/modules/content/"
     xmlns:dc="http://purl.org/dc/elements/1.1/"
     xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title><![CDATA[${escapeXml(title)}]]></title>
    <description><![CDATA[${escapeXml(description)}]]></description>
    <link>${url}</link>
    <language>zh-CN</language>
    <copyright><![CDATA[${escapeXml(author.name)}]]></copyright>
    <managingEditor>${escapeXml(author.email)} (${escapeXml(author.name)})</managingEditor>
    <webMaster>${escapeXml(author.email)} (${escapeXml(author.name)})</webMaster>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <generator>Next.js RSS Feed</generator>
    <atom:link href="${url}/rss" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
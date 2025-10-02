'use client'

import { useState } from 'react'
import { 
  Share2, 
  Twitter, 
  Facebook, 
  Linkedin, 
  Link2, 
  Check,
  MessageCircle,
  Send
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { toast } from 'sonner'
import { Post } from '@/types/blog'

interface SocialShareProps {
  post: Post
  className?: string
}

export function SocialShare({ post, className }: SocialShareProps) {
  const [copied, setCopied] = useState(false)
  
  const url = typeof window !== 'undefined' 
    ? `${window.location.origin}/blog/${post.slug}`
    : `https://your-blog.com/blog/${post.slug}`
    
  const title = post.title
  const description = post.excerpt

  const shareLinks = [
    {
      name: 'Twitter',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      color: 'hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-950/50'
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      color: 'hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-950/50'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      color: 'hover:bg-blue-50 hover:text-blue-800 dark:hover:bg-blue-950/50'
    },
    {
      name: '微信',
      icon: MessageCircle,
      url: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`,
      color: 'hover:bg-green-50 hover:text-green-600 dark:hover:bg-green-950/50',
      special: 'wechat'
    },
    {
      name: '微博',
      icon: Send,
      url: `https://service.weibo.com/share/share.php?title=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      color: 'hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/50'
    }
  ]

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      toast.success('链接已复制到剪贴板')
      
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast.error('复制失败，请手动复制')
    }
  }

  const handleShare = (link: typeof shareLinks[0]) => {
    if (link.special === 'wechat') {
      // 显示微信二维码
      window.open(link.url, '_blank', 'width=300,height=300')
    } else {
      window.open(link.url, '_blank', 'width=600,height=400')
    }
  }

  // 原生分享API
  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: description,
          url
        })
      } catch (error) {
        // 用户取消分享或分享失败
        console.log('分享取消或失败:', error)
      }
    } else {
      // 浏览器不支持原生分享，使用复制链接
      copyToClipboard()
    }
  }

  return (
    <Card className={className}>
      <CardContent className="p-4">
        <div className="space-y-4">
          {/* 标题 */}
          <div className="flex items-center gap-2">
            <Share2 className="h-4 w-4" />
            <h3 className="font-medium">分享文章</h3>
          </div>

          {/* 分享按钮 */}
          <div className="flex flex-wrap gap-2">
            {/* 原生分享按钮（移动端） */}
            {typeof navigator !== 'undefined' && navigator.share && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleNativeShare}
                className="gap-2"
              >
                <Share2 className="h-4 w-4" />
                分享
              </Button>
            )}

            {/* 社交媒体分享 */}
            {shareLinks.map((link) => {
              const Icon = link.icon
              return (
                <Button
                  key={link.name}
                  variant="outline"
                  size="sm"
                  onClick={() => handleShare(link)}
                  className={`gap-2 ${link.color}`}
                  title={`分享到${link.name}`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{link.name}</span>
                </Button>
              )
            })}

            {/* 复制链接 */}
            <Button
              variant="outline"
              size="sm"
              onClick={copyToClipboard}
              className="gap-2"
            >
              {copied ? (
                <Check className="h-4 w-4" />
              ) : (
                <Link2 className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">
                {copied ? '已复制' : '复制链接'}
              </span>
            </Button>
          </div>

          {/* 分享统计 */}
          <div className="pt-2 border-t text-xs text-muted-foreground">
            <div className="flex items-center justify-between">
              <span>分享次数</span>
              <span className="font-medium">42</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// 浮动分享按钮（用于文章详情页）
export function FloatingShare({ post }: { post: Post }) {
  const [isVisible, setIsVisible] = useState(false)

  // 监听滚动显示/隐藏浮动按钮
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY
      setIsVisible(scrollY > 300)
    })
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <SocialShare post={post} className="shadow-lg" />
    </div>
  )
}

// 简化的分享按钮组
export function ShareButtons({ post, size = 'sm' }: { post: Post; size?: 'sm' | 'lg' }) {
  const url = typeof window !== 'undefined' 
    ? `${window.location.origin}/blog/${post.slug}`
    : `https://your-blog.com/blog/${post.slug}`
    
  const title = post.title

  const mainShareLinks = [
    {
      name: 'Twitter',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    }
  ]

  return (
    <div className="flex gap-2">
      {mainShareLinks.map((link) => {
        const Icon = link.icon
        return (
          <Button
            key={link.name}
            variant="ghost"
            size={size}
            onClick={() => window.open(link.url, '_blank', 'width=600,height=400')}
            className="gap-2"
            title={`分享到${link.name}`}
          >
            <Icon className="h-4 w-4" />
            {size === 'lg' && <span>{link.name}</span>}
          </Button>
        )
      })}
    </div>
  )
}
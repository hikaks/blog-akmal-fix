'use client'

import { useState } from 'react'
import { Rss, Mail, Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

export function RssSubscribe() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleEmailSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email) {
      toast.error('请输入邮箱地址')
      return
    }

    // 模拟订阅API调用
    try {
      // 这里应该调用实际的订阅API
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setIsSubscribed(true)
      toast.success('订阅成功！')
      setEmail('')
    } catch (error) {
      toast.error('订阅失败，请稍后重试')
    }
  }

  const copyRssUrl = async () => {
    const rssUrl = `${window.location.origin}/rss`
    
    try {
      await navigator.clipboard.writeText(rssUrl)
      setCopied(true)
      toast.success('RSS链接已复制到剪贴板')
      
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast.error('复制失败，请手动复制')
    }
  }

  const rssUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/rss`

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Rss className="h-6 w-6 text-primary" />
        </div>
        <CardTitle>订阅博客更新</CardTitle>
        <CardDescription>
          获取最新的文章推送，不错过任何精彩内容
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* 邮件订阅 */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium">邮件订阅</h4>
          {!isSubscribed ? (
            <form onSubmit={handleEmailSubscribe} className="space-y-2">
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="输入您的邮箱"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit" size="sm">
                  订阅
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                我们承诺不会发送垃圾邮件，您可以随时取消订阅
              </p>
            </form>
          ) : (
            <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Check className="h-4 w-4 text-green-600" />
              <span className="text-sm text-green-700 dark:text-green-300">
                订阅成功！请查看邮箱确认订阅
              </span>
            </div>
          )}
        </div>

        {/* RSS订阅 */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium">RSS订阅</h4>
          <div className="space-y-2">
            <div className="flex gap-2">
              <Input
                value={rssUrl}
                readOnly
                className="flex-1 font-mono text-xs"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={copyRssUrl}
                className="shrink-0"
              >
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(rssUrl, '_blank')}
                className="flex-1"
              >
                <Rss className="h-4 w-4 mr-2" />
                打开RSS
              </Button>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            使用RSS阅读器订阅，支持Feedly、Inoreader等
          </p>
        </div>

        {/* 推荐阅读器 */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium">推荐RSS阅读器</h4>
          <div className="grid grid-cols-2 gap-2">
            {[
              { name: 'Feedly', url: 'https://feedly.com' },
              { name: 'Inoreader', url: 'https://www.inoreader.com' },
              { name: 'NewsBlur', url: 'https://www.newsblur.com' },
              { name: 'The Old Reader', url: 'https://theoldreader.com' }
            ].map((reader) => (
              <Button
                key={reader.name}
                variant="ghost"
                size="sm"
                onClick={() => window.open(reader.url, '_blank')}
                className="h-8 text-xs"
              >
                {reader.name}
              </Button>
            ))}
          </div>
        </div>

        {/* 订阅统计 */}
        <div className="pt-4 border-t">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>订阅者数量</span>
            <Badge variant="secondary">1,234</Badge>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground mt-2">
            <span>更新频率</span>
            <span>每周2-3篇</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// RSS订阅按钮组件
export function RssSubscribeButton() {
  const [copied, setCopied] = useState(false)

  const copyRssUrl = async () => {
    const rssUrl = `${window.location.origin}/rss`
    
    try {
      await navigator.clipboard.writeText(rssUrl)
      setCopied(true)
      toast.success('RSS链接已复制')
      
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast.error('复制失败')
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={copyRssUrl}
      className="gap-2"
    >
      {copied ? (
        <Check className="h-4 w-4" />
      ) : (
        <Rss className="h-4 w-4" />
      )}
      RSS订阅
    </Button>
  )
}
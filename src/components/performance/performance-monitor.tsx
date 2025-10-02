'use client'

import { useEffect, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AlertTriangle, CheckCircle, Activity } from 'lucide-react'

interface PerformanceMetrics {
  fcp: number // First Contentful Paint
  lcp: number // Largest Contentful Paint
  fid: number // First Input Delay
  cls: number // Cumulative Layout Shift
  ttfb: number // Time to First Byte
}

export function PerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // 只在开发环境显示
    if (process.env.NODE_ENV !== 'development') return

    const measurePerformance = () => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
      
      const newMetrics: PerformanceMetrics = {
        fcp: 0,
        lcp: 0,
        fid: 0,
        cls: 0,
        ttfb: navigation.responseStart - navigation.requestStart
      }

      // First Contentful Paint
      const fcpEntry = performance.getEntriesByName('first-contentful-paint')[0] as PerformanceEntry
      if (fcpEntry) {
        newMetrics.fcp = fcpEntry.startTime
      }

      // Largest Contentful Paint
      new PerformanceObserver((list) => {
        const entries = list.getEntries()
        const lastEntry = entries[entries.length - 1]
        newMetrics.lcp = lastEntry.startTime
        setMetrics({ ...newMetrics })
      }).observe({ entryTypes: ['largest-contentful-paint'] })

      // First Input Delay
      new PerformanceObserver((list) => {
        const entries = list.getEntries()
        entries.forEach((entry: any) => {
          newMetrics.fid = entry.processingStart - entry.startTime
          setMetrics({ ...newMetrics })
        })
      }).observe({ entryTypes: ['first-input'] })

      // Cumulative Layout Shift
      let clsValue = 0
      new PerformanceObserver((list) => {
        const entries = list.getEntries()
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value
          }
        })
        newMetrics.cls = clsValue
        setMetrics({ ...newMetrics })
      }).observe({ entryTypes: ['layout-shift'] })

      setMetrics(newMetrics)
    }

    // 延迟测量以确保页面完全加载
    setTimeout(measurePerformance, 2000)

    // 键盘快捷键切换显示
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'P') {
        setIsVisible(!isVisible)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isVisible])

  if (!isVisible || !metrics) return null

  const getScoreColor = (value: number, type: keyof PerformanceMetrics) => {
    const thresholds = {
      fcp: { good: 1800, poor: 3000 },
      lcp: { good: 2500, poor: 4000 },
      fid: { good: 100, poor: 300 },
      cls: { good: 0.1, poor: 0.25 },
      ttfb: { good: 800, poor: 1800 }
    }

    const threshold = thresholds[type]
    if (value <= threshold.good) return 'text-green-600'
    if (value <= threshold.poor) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBadge = (value: number, type: keyof PerformanceMetrics) => {
    const thresholds = {
      fcp: { good: 1800, poor: 3000 },
      lcp: { good: 2500, poor: 4000 },
      fid: { good: 100, poor: 300 },
      cls: { good: 0.1, poor: 0.25 },
      ttfb: { good: 800, poor: 1800 }
    }

    const threshold = thresholds[type]
    if (value <= threshold.good) {
      return <Badge variant="default" className="bg-green-100 text-green-800">良好</Badge>
    }
    if (value <= threshold.poor) {
      return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">一般</Badge>
    }
    return <Badge variant="destructive">较差</Badge>
  }

  const formatValue = (value: number, type: keyof PerformanceMetrics) => {
    if (type === 'cls') return value.toFixed(3)
    return `${Math.round(value)}ms`
  }

  const metricInfo = [
    { key: 'fcp', name: '首次内容绘制', desc: '页面开始加载到任何内容渲染完成的时间' },
    { key: 'lcp', name: '最大内容绘制', desc: '页面开始加载到最大内容元素渲染完成的时间' },
    { key: 'fid', name: '首次输入延迟', desc: '用户首次与页面交互到浏览器响应的时间' },
    { key: 'cls', name: '累积布局偏移', desc: '页面生命周期内发生的意外布局偏移' },
    { key: 'ttfb', name: '首字节时间', desc: '从请求开始到接收到第一个字节的时间' }
  ]

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96">
      <Card className="shadow-lg">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm flex items-center gap-2">
              <Activity className="h-4 w-4" />
              性能监控
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsVisible(false)}
              className="h-6 w-6 p-0"
            >
              ✕
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {metricInfo.map(({ key, name, desc }) => {
            const value = metrics[key as keyof PerformanceMetrics]
            return (
              <div key={key} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{name}</span>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-mono ${getScoreColor(value, key as keyof PerformanceMetrics)}`}>
                      {formatValue(value, key as keyof PerformanceMetrics)}
                    </span>
                    {getScoreBadge(value, key as keyof PerformanceMetrics)}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
            )
          })}
          
          <div className="pt-2 border-t text-xs text-muted-foreground">
            按 Ctrl+Shift+P 切换显示
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// 性能优化提示组件
export function PerformanceTips() {
  const [tips, setTips] = useState<string[]>([])

  useEffect(() => {
    const checkPerformance = () => {
      const newTips: string[] = []

      // 检查图片优化
      const images = document.querySelectorAll('img')
      let unoptimizedImages = 0
      images.forEach(img => {
        if (!img.src.includes('?w=') && !img.src.includes('data:')) {
          unoptimizedImages++
        }
      })
      if (unoptimizedImages > 0) {
        newTips.push(`发现 ${unoptimizedImages} 张未优化的图片`)
      }

      // 检查CSS和JS文件大小
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
      const largeResources = resources.filter(r => r.transferSize > 1024 * 1024) // 1MB
      if (largeResources.length > 0) {
        newTips.push(`发现 ${largeResources.length} 个大文件 (>1MB)`)
      }

      // 检查字体加载
      const fonts = performance.getEntriesByType('resource').filter(r => r.initiatorType === 'font')
      if (fonts.length > 4) {
        newTips.push('字体文件过多，考虑合并或减少字体数量')
      }

      // 检查第三方脚本
      const thirdPartyScripts = resources.filter(r => 
        r.initiatorType === 'script' && 
        !r.name.includes(window.location.hostname)
      )
      if (thirdPartyScripts.length > 3) {
        newTips.push('第三方脚本较多，可能影响加载性能')
      }

      setTips(newTips)
    }

    // 延迟检查
    setTimeout(checkPerformance, 3000)
  }, [])

  if (tips.length === 0) return null

  return (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-yellow-500" />
          性能优化建议
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {tips.map((tip, index) => (
            <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-yellow-500 mt-0.5">•</span>
              {tip}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

// 预加载组件
export function Preloader({ resources }: { resources: string[] }) {
  useEffect(() => {
    resources.forEach(resource => {
      const link = document.createElement('link')
      link.rel = 'preload'
      link.href = resource
      
      // 根据文件扩展名设置as属性
      const extension = resource.split('.').pop()?.toLowerCase()
      switch (extension) {
        case 'css':
          link.as = 'style'
          break
        case 'js':
          link.as = 'script'
          break
        case 'woff':
        case 'woff2':
          link.as = 'font'
          link.type = `font/${extension}`
          link.crossOrigin = 'anonymous'
          break
        case 'jpg':
        case 'jpeg':
        case 'png':
        case 'webp':
        case 'avif':
          link.as = 'image'
          break
        default:
          link.as = 'fetch'
          link.crossOrigin = 'anonymous'
      }
      
      document.head.appendChild(link)
    })
  }, [resources])

  return null
}
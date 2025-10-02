import { ImageResponse } from 'next/og'

// 图片优化配置
export const imageConfig = {
  // 支持的格式
  formats: ['image/webp', 'image/avif', 'image/jpeg', 'image/png'],
  
  // 质量设置
  quality: {
    webp: 80,
    avif: 75,
    jpeg: 85,
    png: 90
  },
  
  // 尺寸断点
  breakpoints: {
    xs: 320,
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536
  },
  
  // 懒加载配置
  lazyLoading: {
    threshold: 0.1,
    rootMargin: '50px'
  }
}

// 生成响应式图片srcset
export function generateSrcSet(
  baseUrl: string,
  widths: number[] = [320, 640, 768, 1024, 1280, 1536]
): string {
  return widths
    .map(width => `${baseUrl}?w=${width} ${width}w`)
    .join(', ')
}

// 生成现代图片格式URL
export function generateModernImageUrl(
  src: string,
  options: {
    width?: number
    height?: number
    quality?: number
    format?: 'webp' | 'avif' | 'jpeg' | 'png'
  } = {}
): string {
  const { width, height, quality = 80, format = 'webp' } = options
  
  const params = new URLSearchParams()
  
  if (width) params.set('w', width.toString())
  if (height) params.set('h', height.toString())
  params.set('q', quality.toString())
  params.set('f', format)
  
  const separator = src.includes('?') ? '&' : '?'
  return `${src}${separator}${params.toString()}`
}

// 图片压缩工具
export async function compressImage(
  file: File,
  options: {
    maxWidth?: number
    maxHeight?: number
    quality?: number
    format?: 'webp' | 'jpeg' | 'png'
  } = {}
): Promise<File> {
  const { maxWidth = 1920, maxHeight = 1080, quality = 0.8, format = 'webp' } = options
  
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    
    img.onload = () => {
      // 计算新尺寸
      let { width, height } = img
      
      if (width > maxWidth) {
        height = (height * maxWidth) / width
        width = maxWidth
      }
      
      if (height > maxHeight) {
        width = (width * maxHeight) / height
        height = maxHeight
      }
      
      canvas.width = width
      canvas.height = height
      
      // 绘制图片
      ctx?.drawImage(img, 0, 0, width, height)
      
      // 转换为目标格式
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const compressedFile = new File([blob], file.name, {
              type: `image/${format}`,
              lastModified: Date.now()
            })
            resolve(compressedFile)
          } else {
            reject(new Error('图片压缩失败'))
          }
        },
        `image/${format}`,
        quality
      )
    }
    
    img.onerror = () => reject(new Error('图片加载失败'))
    img.src = URL.createObjectURL(file)
  })
}

// 占位符图片生成
export function generatePlaceholder(
  width: number,
  height: number,
  options: {
    text?: string
    bgColor?: string
    textColor?: string
    fontSize?: number
  } = {}
): string {
  const {
    text = `${width}×${height}`,
    bgColor = '#e5e7eb',
    textColor = '#6b7280',
    fontSize = Math.min(width, height) / 10
  } = options
  
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${bgColor}"/>
      <text 
        x="50%" 
        y="50%" 
        text-anchor="middle" 
        dominant-baseline="middle" 
        fill="${textColor}" 
        font-size="${fontSize}" 
        font-family="Arial, sans-serif"
      >
        ${text}
      </text>
    </svg>
  `
  
  return `data:image/svg+xml;base64,${btoa(svg)}`
}

// 模糊占位符生成
export function generateBlurPlaceholder(width: number, height: number): string {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  
  // 创建渐变背景
  const gradient = ctx.createLinearGradient(0, 0, width, height)
  gradient.addColorStop(0, '#f3f4f6')
  gradient.addColorStop(1, '#e5e7eb')
  
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, width, height)
  
  // 添加一些噪声
  for (let i = 0; i < 100; i++) {
    const x = Math.random() * width
    const y = Math.random() * height
    const size = Math.random() * 2
    const opacity = Math.random() * 0.1
    
    ctx.fillStyle = `rgba(0, 0, 0, ${opacity})`
    ctx.fillRect(x, y, size, size)
  }
  
  return canvas.toDataURL('image/jpeg', 0.1)
}

// 图片格式检测
export function detectImageFormat(file: File): string | null {
  const signatures = {
    'image/jpeg': ['FF D8 FF'],
    'image/png': ['89 50 4E 47'],
    'image/gif': ['47 49 46 38'],
    'image/webp': ['52 49 46 46'],
    'image/avif': ['00 00 00 20 66 74 79 70 61 76 69 66']
  }
  
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = () => {
      const bytes = new Uint8Array(reader.result as ArrayBuffer)
      const hex = Array.from(bytes.slice(0, 12))
        .map(b => b.toString(16).padStart(2, '0').toUpperCase())
        .join(' ')
      
      for (const [format, signature] of Object.entries(signatures)) {
        if (signature.some(sig => hex.startsWith(sig))) {
          resolve(format)
          return
        }
      }
      
      resolve(null)
    }
    reader.readAsArrayBuffer(file.slice(0, 12))
  }) as Promise<string | null>
}

// 图片缓存管理
class ImageCache {
  private cache = new Map<string, HTMLImageElement>()
  private loading = new Map<string, Promise<HTMLImageElement>>()
  
  async loadImage(src: string): Promise<HTMLImageElement> {
    // 检查缓存
    if (this.cache.has(src)) {
      return this.cache.get(src)!
    }
    
    // 检查是否正在加载
    if (this.loading.has(src)) {
      return this.loading.get(src)!
    }
    
    // 开始加载
    const promise = new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image()
      img.onload = () => {
        this.cache.set(src, img)
        this.loading.delete(src)
        resolve(img)
      }
      img.onerror = () => {
        this.loading.delete(src)
        reject(new Error(`图片加载失败: ${src}`))
      }
      img.src = src
    })
    
    this.loading.set(src, promise)
    return promise
  }
  
  preloadImages(sources: string[]): Promise<HTMLImageElement[]> {
    return Promise.all(sources.map(src => this.loadImage(src)))
  }
  
  clearCache(): void {
    this.cache.clear()
    this.loading.clear()
  }
  
  getCacheSize(): number {
    return this.cache.size
  }
}

export const imageCache = new ImageCache()

// 图片性能监控
export class ImagePerformanceMonitor {
  private metrics = new Map<string, PerformanceEntry>()
  
  observeImage(src: string): void {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries()
      entries.forEach(entry => {
        if (entry.name.includes(src)) {
          this.metrics.set(src, entry)
        }
      })
    })
    
    observer.observe({ entryTypes: ['resource'] })
  }
  
  getMetrics(src: string): PerformanceEntry | undefined {
    return this.metrics.get(src)
  }
  
  getAllMetrics(): Map<string, PerformanceEntry> {
    return new Map(this.metrics)
  }
  
  clearMetrics(): void {
    this.metrics.clear()
  }
}

export const imagePerformanceMonitor = new ImagePerformanceMonitor()
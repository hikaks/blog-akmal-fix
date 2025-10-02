'use client'

import Image, { ImageProps } from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface OptimizedImageProps extends Omit<ImageProps, 'onLoad' | 'onError'> {
  fallback?: string
  wrapperClassName?: string
  enableBlur?: boolean
  lazyBoundary?: string
}

export function OptimizedImage({
  src,
  alt,
  fallback = '/images/placeholder.jpg',
  className,
  wrapperClassName,
  enableBlur = true,
  lazyBoundary = '200px',
  priority = false,
  ...props
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [currentSrc, setCurrentSrc] = useState(src)

  const handleLoad = () => {
    setIsLoading(false)
  }

  const handleError = () => {
    if (!hasError && currentSrc !== fallback) {
      setCurrentSrc(fallback)
      setHasError(true)
    }
    setIsLoading(false)
  }

  return (
    <div className={cn('relative overflow-hidden', wrapperClassName)}>
      {/* 加载占位符 */}
      {isLoading && enableBlur && (
        <div className="absolute inset-0 bg-muted animate-pulse">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-muted-foreground/10 to-transparent" />
        </div>
      )}
      
      {/* 图片 */}
      <Image
        src={currentSrc}
        alt={alt}
        className={cn(
          'transition-opacity duration-300',
          isLoading ? 'opacity-0' : 'opacity-100',
          className
        )}
        onLoad={handleLoad}
        onError={handleError}
        placeholder={enableBlur ? 'blur' : 'empty'}
        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        priority={priority}
        {...props}
      />
      
      {/* 错误状态 */}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground">
          <div className="text-center p-4">
            <div className="text-2xl mb-2">🖼️</div>
            <p className="text-sm">图片加载失败</p>
          </div>
        </div>
      )}
    </div>
  )
}

// 响应式图片组件
export function ResponsiveImage({
  src,
  alt,
  className,
  aspectRatio = '16/9',
  ...props
}: OptimizedImageProps & { aspectRatio?: string }) {
  return (
    <div 
      className={cn('relative w-full', className)}
      style={{ aspectRatio }}
    >
      <OptimizedImage
        src={src}
        alt={alt}
        fill
        className="object-cover"
        {...props}
      />
    </div>
  )
}

// 头像组件
export function Avatar({
  src,
  alt,
  name,
  size = 'md',
  className
}: {
  src?: string
  alt?: string
  name?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}) {
  const sizeClasses = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
    xl: 'h-16 w-16 text-lg'
  }

  if (src) {
    return (
      <div className={cn(
        'relative rounded-full overflow-hidden bg-muted',
        sizeClasses[size],
        className
      )}>
        <OptimizedImage
          src={src}
          alt={alt || name || '头像'}
          fill
          className="object-cover"
          enableBlur={false}
        />
      </div>
    )
  }

  // 默认头像（显示首字母）
  const initial = name?.charAt(0)?.toUpperCase() || '?'

  return (
    <div className={cn(
      'relative rounded-full overflow-hidden bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-medium',
      sizeClasses[size],
      className
    )}>
      {initial}
    </div>
  )
}

// 图片画廊组件
export function ImageGallery({
  images,
  className,
  columns = 3
}: {
  images: Array<{ src: string; alt: string }>
  className?: string
  columns?: 2 | 3 | 4
}) {
  const gridClasses = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4'
  }

  return (
    <div className={cn(
      'grid gap-4',
      gridClasses[columns],
      className
    )}>
      {images.map((image, index) => (
        <div key={index} className="relative aspect-square">
          <OptimizedImage
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover rounded-lg cursor-pointer hover:scale-105 transition-transform"
            onClick={() => {
              // 这里可以添加图片预览功能
              window.open(image.src, '_blank')
            }}
          />
        </div>
      ))}
    </div>
  )
}

// 懒加载图片组件
export function LazyImage({
  src,
  alt,
  className,
  threshold = 0.1,
  ...props
}: OptimizedImageProps & { threshold?: number }) {
  const [isInView, setIsInView] = useState(false)
  const [ref, setRef] = useState<HTMLDivElement | null>(null)

  React.useEffect(() => {
    if (!ref) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.unobserve(ref)
        }
      },
      { threshold }
    )

    observer.observe(ref)

    return () => {
      observer.unobserve(ref)
    }
  }, [ref, threshold])

  return (
    <div ref={setRef} className={cn('relative', className)}>
      {isInView ? (
        <OptimizedImage
          src={src}
          alt={alt}
          className={className}
          {...props}
        />
      ) : (
        <div className="w-full h-full bg-muted animate-pulse rounded" />
      )}
    </div>
  )
}

// 图片预览组件
export function ImagePreview({
  src,
  alt,
  isOpen,
  onClose
}: {
  src: string
  alt: string
  isOpen: boolean
  onClose: () => void
}) {
  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div className="relative max-w-4xl max-h-full">
        <OptimizedImage
          src={src}
          alt={alt}
          width={1200}
          height={800}
          className="max-w-full max-h-full object-contain"
          priority
        />
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
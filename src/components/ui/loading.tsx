import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function LoadingSpinner({ size = 'md', className }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8'
  }

  return (
    <Loader2 
      className={cn(
        'animate-spin',
        sizeClasses[size],
        className
      )} 
    />
  )
}

// 加载骨架屏组件
export function SkeletonCard() {
  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
      <div className="p-6">
        <div className="space-y-4">
          {/* 标题骨架 */}
          <div className="space-y-2">
            <div className="h-4 bg-muted rounded w-3/4 animate-pulse" />
            <div className="h-4 bg-muted rounded w-1/2 animate-pulse" />
          </div>
          
          {/* 摘要骨架 */}
          <div className="space-y-2">
            <div className="h-3 bg-muted rounded w-full animate-pulse" />
            <div className="h-3 bg-muted rounded w-5/6 animate-pulse" />
            <div className="h-3 bg-muted rounded w-4/6 animate-pulse" />
          </div>
          
          {/* 元数据骨架 */}
          <div className="flex items-center gap-4">
            <div className="h-3 bg-muted rounded w-16 animate-pulse" />
            <div className="h-3 bg-muted rounded w-20 animate-pulse" />
            <div className="h-3 bg-muted rounded w-24 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function SkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}

// 文章详情页骨架屏
export function ArticleSkeleton() {
  return (
    <article className="max-w-4xl mx-auto">
      {/* 头部骨架 */}
      <div className="mb-8 space-y-4">
        <div className="h-8 bg-muted rounded w-3/4 animate-pulse" />
        <div className="h-4 bg-muted rounded w-full animate-pulse" />
        <div className="h-4 bg-muted rounded w-2/3 animate-pulse" />
        
        {/* 作者信息骨架 */}
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-muted rounded-full animate-pulse" />
          <div className="space-y-2">
            <div className="h-4 bg-muted rounded w-24 animate-pulse" />
            <div className="h-3 bg-muted rounded w-32 animate-pulse" />
          </div>
        </div>
      </div>

      {/* 内容骨架 */}
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <div className="space-y-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-4 bg-muted rounded w-full animate-pulse" />
              <div className="h-4 bg-muted rounded w-5/6 animate-pulse" />
              {i % 3 === 0 && <div className="h-32 bg-muted rounded animate-pulse" />}
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

// 页面级加载组件
export function PageLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <LoadingSpinner size="lg" />
        <p className="text-muted-foreground">加载中...</p>
      </div>
    </div>
  )
}

// 内联加载组件
export function InlineLoading({ text = '加载中...' }: { text?: string }) {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <LoadingSpinner size="sm" />
      <span>{text}</span>
    </div>
  )
}

// 按钮加载状态
export function LoadingButton({ 
  children, 
  isLoading, 
  className 
}: { 
  children: React.ReactNode
  isLoading: boolean
  className?: string 
}) {
  return (
    <button 
      className={cn(
        'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4',
        className
      )}
      disabled={isLoading}
    >
      {isLoading && <LoadingSpinner size="sm" className="mr-2" />}
      {children}
    </button>
  )
}

// 进度条组件
export function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="w-full bg-secondary rounded-full h-2">
      <div 
        className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  )
}

// 延迟加载组件
export function LazyLoad({ 
  children, 
  fallback, 
  delay = 200 
}: { 
  children: React.ReactNode
  fallback?: React.ReactNode
  delay?: number 
}) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  if (!show) {
    return fallback || <InlineLoading />
  }

  return <>{children}</>
}

// 图片加载组件
export function ImageWithLoading({ 
  src, 
  alt, 
  className,
  fallback: Fallback 
}: {
  src: string
  alt: string
  className?: string
  fallback?: React.ReactNode
}) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return Fallback || (
      <div className={cn(
        'flex items-center justify-center bg-muted text-muted-foreground',
        className
      )}>
        <span>图片加载失败</span>
      </div>
    )
  }

  return (
    <div className={cn('relative', className)}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted">
          <LoadingSpinner />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={cn(className, isLoading && 'opacity-0')}
        onLoad={() => setIsLoading(false)}
        onError={() => setHasError(true)}
      />
    </div>
  )
}
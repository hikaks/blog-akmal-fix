'use client'

import React from 'react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
  errorInfo?: React.ErrorInfo
}

interface ErrorBoundaryProps {
  children: React.ReactNode
  fallback?: React.ComponentType<{ error?: Error; reset: () => void }>
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    this.setState({ error, errorInfo })
    
    // 记录错误到控制台
    console.error('ErrorBoundary caught an error:', error, errorInfo)
    
    // 调用自定义错误处理
    this.props.onError?.(error, errorInfo)
    
    // 这里可以添加错误上报逻辑
    // reportError(error, errorInfo)
  }

  reset = () => {
    this.setState({ hasError: false, error: undefined, errorInfo: undefined })
  }

  render() {
    if (this.state.hasError) {
      const FallbackComponent = this.props.fallback || DefaultErrorFallback
      return <FallbackComponent error={this.state.error} reset={this.reset} />
    }

    return this.props.children
  }
}

// 默认错误回退组件
function DefaultErrorFallback({ error, reset }: { error?: Error; reset: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
            <AlertTriangle className="h-6 w-6 text-destructive" />
          </div>
          <CardTitle className="text-2xl">出现错误</CardTitle>
          <CardDescription>
            抱歉，页面遇到了一些问题。请尝试刷新页面或稍后再试。
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {error && (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>错误详情</AlertTitle>
              <AlertDescription className="mt-2 text-xs font-mono">
                {error.message}
              </AlertDescription>
            </Alert>
          )}
          
          <div className="flex gap-2">
            <Button onClick={reset} className="flex-1">
              <RefreshCw className="h-4 w-4 mr-2" />
              重试
            </Button>
            <Button 
              variant="outline" 
              onClick={() => window.location.href = '/'}
              className="flex-1"
            >
              <Home className="h-4 w-4 mr-2" />
              返回首页
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// 简化的错误显示组件
export function ErrorMessage({ 
  error, 
  reset, 
  className 
}: { 
  error?: Error
  reset?: () => void
  className?: string 
}) {
  return (
    <Alert className={className}>
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>发生错误</AlertTitle>
      <AlertDescription>
        {error?.message || '未知错误'}
        {reset && (
          <Button 
            variant="link" 
            onClick={reset} 
            className="p-0 h-auto font-normal"
          >
            重试
          </Button>
        )}
      </AlertDescription>
    </Alert>
  )
}

// 异步错误边界Hook
export function useAsyncError() {
  const [error, setError] = React.useState<Error | null>(null)

  const reset = () => setError(null)

  const throwError = (error: Error) => {
    setError(error)
  }

  React.useEffect(() => {
    if (error) {
      throw error
    }
  }, [error])

  return { throwError, reset }
}

// 错误报告工具
export function reportError(error: Error, errorInfo?: any) {
  // 这里可以集成错误监控服务
  // 例如：Sentry, LogRocket, Bugsnag等
  
  console.group('🚨 Error Report')
  console.error('Error:', error)
  console.error('Error Info:', errorInfo)
  console.error('User Agent:', navigator.userAgent)
  console.error('URL:', window.location.href)
  console.error('Timestamp:', new Date().toISOString())
  console.groupEnd()

  // 发送错误到监控服务
  // captureException(error, { extra: errorInfo })
}

// 网络错误处理
export function handleNetworkError(error: any): string {
  if (!navigator.onLine) {
    return '网络连接已断开，请检查网络设置'
  }

  if (error.response) {
    // 服务器响应错误
    const status = error.response.status
    switch (status) {
      case 400:
        return '请求参数错误'
      case 401:
        return '未授权，请重新登录'
      case 403:
        return '没有权限访问此资源'
      case 404:
        return '请求的资源不存在'
      case 500:
        return '服务器内部错误'
      case 502:
        return '网关错误'
      case 503:
        return '服务暂时不可用'
      default:
        return `服务器错误 (${status})`
    }
  } else if (error.request) {
    // 网络请求失败
    return '网络请求失败，请检查网络连接'
  } else {
    // 其他错误
    return error.message || '未知错误'
  }
}

// 重试机制Hook
export function useRetry(
  fn: () => Promise<any>,
  options: {
    maxAttempts?: number
    delay?: number
    onRetry?: (attempt: number, error: Error) => void
  } = {}
) {
  const { maxAttempts = 3, delay = 1000, onRetry } = options
  const [attempt, setAttempt] = React.useState(0)
  const [isRetrying, setIsRetrying] = React.useState(false)

  const execute = React.useCallback(async () => {
    setIsRetrying(true)
    
    try {
      const result = await fn()
      setAttempt(0)
      setIsRetrying(false)
      return result
    } catch (error) {
      const currentAttempt = attempt + 1
      
      if (currentAttempt < maxAttempts) {
        setAttempt(currentAttempt)
        onRetry?.(currentAttempt, error as Error)
        
        // 指数退避延迟
        const retryDelay = delay * Math.pow(2, currentAttempt - 1)
        await new Promise(resolve => setTimeout(resolve, retryDelay))
        
        return execute()
      } else {
        setIsRetrying(false)
        throw error
      }
    }
  }, [fn, attempt, maxAttempts, delay, onRetry])

  return { execute, isRetrying, attempt }
}
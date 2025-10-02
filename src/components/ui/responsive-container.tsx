import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface ResponsiveContainerProps {
  children: ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export function ResponsiveContainer({ 
  children, 
  className,
  size = 'lg',
  padding = 'md'
}: ResponsiveContainerProps) {
  const sizeClasses = {
    sm: 'max-w-4xl',
    md: 'max-w-6xl', 
    lg: 'max-w-7xl',
    xl: 'max-w-8xl',
    full: 'max-w-full'
  }

  const paddingClasses = {
    none: '',
    sm: 'px-4 sm:px-6',
    md: 'px-4 sm:px-6 lg:px-8',
    lg: 'px-4 sm:px-8 lg:px-12'
  }

  return (
    <div className={cn(
      'mx-auto w-full',
      sizeClasses[size],
      paddingClasses[padding],
      className
    )}>
      {children}
    </div>
  )
}

// 响应式网格组件
interface ResponsiveGridProps {
  children: ReactNode
  className?: string
  cols?: {
    default?: number
    sm?: number
    md?: number
    lg?: number
    xl?: number
  }
  gap?: 'sm' | 'md' | 'lg'
}

export function ResponsiveGrid({ 
  children, 
  className,
  cols = { default: 1, sm: 2, md: 3, lg: 4 },
  gap = 'md'
}: ResponsiveGridProps) {
  const gridClasses = {
    cols: `grid-cols-${cols.default} sm:grid-cols-${cols.sm} md:grid-cols-${cols.md} lg:grid-cols-${cols.lg} xl:grid-cols-${cols.xl}`,
    gap: {
      sm: 'gap-3',
      md: 'gap-4', 
      lg: 'gap-6'
    }
  }

  return (
    <div className={cn(
      'grid',
      `grid-cols-${cols.default}`,
      cols.sm && `sm:grid-cols-${cols.sm}`,
      cols.md && `md:grid-cols-${cols.md}`,
      cols.lg && `lg:grid-cols-${cols.lg}`,
      cols.xl && `xl:grid-cols-${cols.xl}`,
      gridClasses.gap[gap],
      className
    )}>
      {children}
    </div>
  )
}

// 响应式文本组件
interface ResponsiveTextProps {
  children: ReactNode
  className?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl'
  weight?: 'normal' | 'medium' | 'semibold' | 'bold'
  as?: keyof JSX.IntrinsicElements
}

export function ResponsiveText({ 
  children, 
  className,
  size = 'md',
  weight = 'normal',
  as: Component = 'p'
}: ResponsiveTextProps) {
  const sizeClasses = {
    xs: 'text-xs sm:text-sm',
    sm: 'text-sm sm:text-base',
    md: 'text-base sm:text-lg',
    lg: 'text-lg sm:text-xl lg:text-2xl',
    xl: 'text-xl sm:text-2xl lg:text-3xl',
    '2xl': 'text-2xl sm:text-3xl lg:text-4xl',
    '3xl': 'text-3xl sm:text-4xl lg:text-5xl',
    '4xl': 'text-4xl sm:text-5xl lg:text-6xl',
    '5xl': 'text-5xl sm:text-6xl lg:text-7xl'
  }

  const weightClasses = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold'
  }

  return (
    <Component className={cn(
      sizeClasses[size],
      weightClasses[weight],
      className
    )}>
      {children}
    </Component>
  )
}

// 响应式间距组件
interface ResponsiveSpaceProps {
  children: ReactNode
  className?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  direction?: 'vertical' | 'horizontal' | 'both'
}

export function ResponsiveSpace({ 
  children, 
  className,
  size = 'md',
  direction = 'vertical'
}: ResponsiveSpaceProps) {
  const spaceClasses = {
    xs: {
      vertical: 'space-y-1 sm:space-y-2',
      horizontal: 'space-x-1 sm:space-x-2',
      both: 'space-y-1 sm:space-y-2 space-x-1 sm:space-x-2'
    },
    sm: {
      vertical: 'space-y-2 sm:space-y-3',
      horizontal: 'space-x-2 sm:space-x-3',
      both: 'space-y-2 sm:space-y-3 space-x-2 sm:space-x-3'
    },
    md: {
      vertical: 'space-y-3 sm:space-y-4 lg:space-y-6',
      horizontal: 'space-x-3 sm:space-x-4 lg:space-x-6',
      both: 'space-y-3 sm:space-y-4 lg:space-y-6 space-x-3 sm:space-x-4 lg:space-x-6'
    },
    lg: {
      vertical: 'space-y-4 sm:space-y-6 lg:space-y-8',
      horizontal: 'space-x-4 sm:space-x-6 lg:space-x-8',
      both: 'space-y-4 sm:space-y-6 lg:space-y-8 space-x-4 sm:space-x-6 lg:space-x-8'
    },
    xl: {
      vertical: 'space-y-6 sm:space-y-8 lg:space-y-12',
      horizontal: 'space-x-6 sm:space-x-8 lg:space-x-12',
      both: 'space-y-6 sm:space-y-8 lg:space-y-12 space-x-6 sm:space-x-8 lg:space-x-12'
    }
  }

  return (
    <div className={cn(
      spaceClasses[size][direction],
      className
    )}>
      {children}
    </div>
  )
}

// 响应式显示组件
interface ResponsiveShowProps {
  children: ReactNode
  above?: 'sm' | 'md' | 'lg' | 'xl'
  below?: 'sm' | 'md' | 'lg' | 'xl'
  only?: 'mobile' | 'tablet' | 'desktop'
}

export function ResponsiveShow({ 
  children, 
  above,
  below,
  only
}: ResponsiveShowProps) {
  let className = ''

  if (only === 'mobile') {
    className = 'block sm:hidden'
  } else if (only === 'tablet') {
    className = 'hidden sm:block lg:hidden'
  } else if (only === 'desktop') {
    className = 'hidden lg:block'
  } else if (above) {
    className = `hidden ${above}:block`
  } else if (below) {
    className = `block ${below}:hidden`
  }

  return <div className={className}>{children}</div>
}
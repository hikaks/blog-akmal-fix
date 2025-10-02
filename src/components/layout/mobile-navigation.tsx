'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Menu, 
  X, 
  Home, 
  BookOpen, 
  User, 
  Tag, 
  Search,
  Moon,
  Sun,
  ChevronDown
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'

interface MobileNavigationProps {
  categories: Array<{ name: string; slug: string; count: number }>
  authors: Array<{ name: string; slug: string; avatar?: string }>
}

export function MobileNavigation({ categories, authors }: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()

  // 关闭移动菜单当路径改变时
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  // 处理展开/收起
  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  // 导航链接组件
  const NavLink = ({ 
    href, 
    children, 
    icon: Icon,
    badge,
    isActive = false 
  }: {
    href: string
    children: React.ReactNode
    icon?: any
    badge?: string
    isActive?: boolean
  }) => (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
        "hover:bg-accent hover:text-accent-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isActive && "bg-accent text-accent-foreground"
      )}
      onClick={() => setIsOpen(false)}
    >
      {Icon && <Icon className="h-4 w-4" />}
      <span className="flex-1">{children}</span>
      {badge && <Badge variant="secondary" className="text-xs">{badge}</Badge>}
    </Link>
  )

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden h-9 w-9 p-0"
          aria-label="打开菜单"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      
      <SheetContent 
        side="left" 
        className="w-80 p-0 overflow-y-auto"
        aria-label="移动端导航菜单"
      >
        <div className="flex flex-col h-full">
          {/* 头部 */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-semibold">导航菜单</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8 p-0"
              aria-label="关闭菜单"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* 搜索按钮 */}
          <div className="p-4 border-b">
            <Button
              variant="outline"
              className="w-full justify-start gap-2"
              onClick={() => {
                // 触发搜索
                const event = new CustomEvent('open-search')
                window.dispatchEvent(event)
                setIsOpen(false)
              }}
            >
              <Search className="h-4 w-4" />
              搜索文章...
            </Button>
          </div>

          {/* 主导航 */}
          <nav className="flex-1 p-4 space-y-6">
            {/* 基础导航 */}
            <div className="space-y-1">
              <NavLink 
                href="/" 
                icon={Home}
                isActive={pathname === '/'}
              >
                首页
              </NavLink>
              <NavLink 
                href="/category" 
                icon={Tag}
                isActive={pathname.startsWith('/category')}
              >
                分类
              </NavLink>
              <NavLink 
                href="/authors" 
                icon={User}
                isActive={pathname.startsWith('/authors')}
              >
                作者
              </NavLink>
              <NavLink 
                href="/blog" 
                icon={BookOpen}
                isActive={pathname.startsWith('/blog')}
              >
                所有文章
              </NavLink>
            </div>

            {/* 分类 */}
            <div className="space-y-2">
              <button
                onClick={() => toggleSection('categories')}
                className="flex items-center justify-between w-full px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>分类</span>
                <ChevronDown 
                  className={cn(
                    "h-4 w-4 transition-transform",
                    expandedSection === 'categories' && "rotate-180"
                  )} 
                />
              </button>
              {expandedSection === 'categories' && (
                <div className="space-y-1 pl-3">
                  {categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/categories/${category.slug}`}
                      className={cn(
                        "flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors",
                        "hover:bg-accent hover:text-accent-foreground",
                        pathname === `/categories/${category.slug}` && "bg-accent text-accent-foreground"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <span>{category.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {category.count}
                      </Badge>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 作者 */}
            <div className="space-y-2">
              <button
                onClick={() => toggleSection('authors')}
                className="flex items-center justify-between w-full px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>作者</span>
                <ChevronDown 
                  className={cn(
                    "h-4 w-4 transition-transform",
                    expandedSection === 'authors' && "rotate-180"
                  )} 
                />
              </button>
              {expandedSection === 'authors' && (
                <div className="space-y-1 pl-3">
                  {authors.map((author) => (
                    <Link
                      key={author.slug}
                      href={`/authors/${author.slug}`}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                        "hover:bg-accent hover:text-accent-foreground",
                        pathname === `/authors/${author.slug}` && "bg-accent text-accent-foreground"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <div className="h-6 w-6 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-xs font-medium text-primary-foreground">
                        {author.name.charAt(0)}
                      </div>
                      <span>{author.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 标签 */}
            <div className="space-y-2">
              <Link
                href="/tags"
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  "hover:bg-accent hover:text-accent-foreground",
                  pathname === '/tags' && "bg-accent text-accent-foreground"
                )}
                onClick={() => setIsOpen(false)}
              >
                <Tag className="h-4 w-4" />
                <span>所有标签</span>
              </Link>
            </div>
          </nav>

          {/* 底部工具 */}
          <div className="p-4 border-t space-y-3">
            {/* 主题切换 */}
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start gap-2"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
              {theme === 'dark' ? '浅色模式' : '深色模式'}
            </Button>

            {/* 外部链接 */}
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="flex-1">
                GitHub
              </Button>
              <Button variant="ghost" size="sm" className="flex-1">
                Twitter
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

// 移动端底部导航栏
export function MobileBottomNav() {
  const pathname = usePathname()

  const navItems = [
    { href: '/', icon: Home, label: '首页' },
    { href: '/category', icon: Tag, label: '分类' },
    { href: '/authors', icon: User, label: '作者' },
    { href: '/blog', icon: BookOpen, label: '文章' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t md:hidden z-40">
      <div className="grid grid-cols-4 h-16">
        {navItems.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex flex-col items-center justify-center gap-1 text-xs transition-colors",
              "hover:text-primary",
              pathname === href ? "text-primary" : "text-muted-foreground"
            )}
          >
            <Icon className="h-5 w-5" />
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}
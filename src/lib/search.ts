import { Post } from '@/types/blog'
import { getAllPosts } from '@/lib/posts'

// 搜索结果接口
export interface SearchResult {
  posts: Post[]
  total: number
}

// 搜索索引
let searchIndex: Post[] | null = null

// 初始化搜索索引
async function initializeSearchIndex() {
  if (!searchIndex) {
    searchIndex = await getAllPosts()
  }
  return searchIndex
}

// 清理文本用于搜索
function cleanText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s\u4e00-\u9fff]/g, '') // 保留中文字符
    .trim()
}

// 计算搜索相关性分数
function calculateRelevanceScore(post: Post, query: string): number {
  const cleanQuery = cleanText(query)
  const queryTerms = cleanQuery.split(/\s+/)
  
  let score = 0
  const title = cleanText(post.title)
  const excerpt = cleanText(post.excerpt)
  const content = cleanText(post.content)
  const tags = post.tags.map(tag => cleanText(tag.name)).join(' ')
  const category = cleanText(post.category.name)
  const author = cleanText(post.author.name)

  // 标题匹配权重最高
  queryTerms.forEach(term => {
    if (title.includes(term)) {
      score += term === title ? 100 : 50 // 完全匹配更高分
    }
    
    // 标签匹配
    if (tags.includes(term)) {
      score += 30
    }
    
    // 分类匹配
    if (category.includes(term)) {
      score += 25
    }
    
    // 作者匹配
    if (author.includes(term)) {
      score += 20
    }
    
    // 摘要匹配
    if (excerpt.includes(term)) {
      score += 15
    }
    
    // 内容匹配
    if (content.includes(term)) {
      score += 10
    }
  })

  // 如果查询词在标题中完全匹配，大幅提升分数
  if (title === cleanQuery) {
    score += 200
  }

  return score
}

// 搜索文章
export async function getSearchResults(query: string): Promise<Post[]> {
  if (!query || query.trim().length < 2) {
    return []
  }

  await initializeSearchIndex()
  
  if (!searchIndex) {
    return []
  }

  const cleanQuery = cleanText(query.trim())
  
  // 过滤并计算相关性分数
  const results = searchIndex
    .map(post => ({
      post,
      score: calculateRelevanceScore(post, cleanQuery)
    }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(item => item.post)

  return results.slice(0, 20) // 限制结果数量
}

// 高级搜索选项
export interface AdvancedSearchOptions {
  category?: string
  author?: string
  tags?: string[]
  dateRange?: {
    from?: Date
    to?: Date
  }
  sortBy?: 'relevance' | 'date' | 'title'
  sortOrder?: 'asc' | 'desc'
}

// 高级搜索
export async function advancedSearch(
  query: string,
  options: AdvancedSearchOptions = {}
): Promise<Post[]> {
  await initializeSearchIndex()
  
  if (!searchIndex) {
    return []
  }

  let results = await getSearchResults(query)

  // 应用过滤器
  if (options.category) {
    results = results.filter(post => 
      post.category.slug === options.category
    )
  }

  if (options.author) {
    results = results.filter(post => 
      post.author.slug === options.author
    )
  }

  if (options.tags && options.tags.length > 0) {
    results = results.filter(post => 
      options.tags!.some(tag => 
        post.tags.some(postTag => postTag.slug === tag)
      )
    )
  }

  if (options.dateRange) {
    results = results.filter(post => {
      const postDate = new Date(post.publishedAt)
      if (options.dateRange!.from && postDate < options.dateRange!.from) {
        return false
      }
      if (options.dateRange!.to && postDate > options.dateRange!.to) {
        return false
      }
      return true
    })
  }

  // 排序
  switch (options.sortBy) {
    case 'date':
      results.sort((a, b) => {
        const dateA = new Date(a.publishedAt).getTime()
        const dateB = new Date(b.publishedAt).getTime()
        return options.sortOrder === 'asc' ? dateA - dateB : dateB - dateA
      })
      break
    case 'title':
      results.sort((a, b) => {
        const comparison = a.title.localeCompare(b.title)
        return options.sortOrder === 'asc' ? comparison : -comparison
      })
      break
    case 'relevance':
    default:
      // 已经按相关性排序
      break
  }

  return results
}

// 搜索建议
export async function getSearchSuggestions(query: string): Promise<string[]> {
  if (!query || query.trim().length < 2) {
    return []
  }

  await initializeSearchIndex()
  
  if (!searchIndex) {
    return []
  }

  const cleanQuery = cleanText(query.trim())
  const suggestions = new Set<string>()

  // 从标题中提取建议
  searchIndex.forEach(post => {
    const title = cleanText(post.title)
    if (title.includes(cleanQuery)) {
      // 提取包含查询词的短语
      const words = title.split(/\s+/)
      words.forEach(word => {
        if (word.includes(cleanQuery) && word.length > cleanQuery.length) {
          suggestions.add(word)
        }
      })
    }
  })

  // 从标签中提取建议
  searchIndex.forEach(post => {
    post.tags.forEach(tag => {
      const tagName = cleanText(tag.name)
      if (tagName.includes(cleanQuery) && tagName !== cleanQuery) {
        suggestions.add(tag.name)
      }
    })
  })

  // 从分类中提取建议
  const categories = new Set(searchIndex.map(post => post.category.name))
  categories.forEach(category => {
    const categoryName = cleanText(category)
    if (categoryName.includes(cleanQuery) && categoryName !== cleanQuery) {
      suggestions.add(category)
    }
  })

  return Array.from(suggestions).slice(0, 8)
}

// 热门搜索词
export async function getPopularSearchTerms(): Promise<string[]> {
  await initializeSearchIndex()
  
  if (!searchIndex) {
    return []
  }

  // 统计标签频率
  const tagCounts = new Map<string, number>()
  searchIndex.forEach(post => {
    post.tags.forEach(tag => {
      tagCounts.set(tag.name, (tagCounts.get(tag.name) || 0) + 1)
    })
  })

  // 按频率排序并返回前10个
  return Array.from(tagCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([tag]) => tag)
}
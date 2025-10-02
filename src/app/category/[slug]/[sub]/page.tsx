import { notFound } from 'next/navigation';
import { MainLayout } from '@/components/layout/main-layout';
import { ArticleGrid } from '@/components/blog';
import { CategoryPill } from '@/components/blog';
import { contentService } from '@/lib/content-service';
import { getAllCategories } from '@/lib/content';
import { Article, Category } from '@/types/content';
import { Metadata } from 'next';
import { Suspense } from 'react';
import { CategoryHeader } from '@/components/category/category-header';
import { CategorySidebar } from '@/components/category/category-sidebar';
import { CategoryLoadingSkeleton } from '@/components/category/category-loading-skeleton';

interface SubcategoryPageProps {
  params: Promise<{
    slug: string;
    sub: string;
  }>;
  searchParams: Promise<{
    page?: string;
    sort?: 'newest' | 'oldest' | 'popular';
  }>;
}

// Generate static params for all subcategories
export async function generateStaticParams(): Promise<{ slug: string; sub: string }[]> {
  const categories = getAllCategories();
  const params: { slug: string; sub: string }[] = [];
  
  categories.forEach((category) => {
    if (category.subcategories) {
      category.subcategories.forEach((subcategory) => {
        params.push({
          slug: category.slug,
          sub: subcategory.slug,
        });
      });
    }
  });
  
  return params;
}

// Generate metadata for SEO
export async function generateMetadata({ params }: SubcategoryPageProps): Promise<Metadata> {
  const { slug, sub } = await params;
  const categories = getAllCategories();
  const category = categories.find(c => c.slug === slug);
  const subcategory = category?.subcategories?.find(s => s.slug === sub);
  
  if (!category || !subcategory) {
    return {
      title: 'Category Not Found',
      description: 'The requested category could not be found.',
    };
  }

  return {
    title: `${subcategory.name} - ${category.name} - Times Blog`,
    description: subcategory.description || `Explore the latest ${subcategory.name.toLowerCase()} articles and insights within ${category.name.toLowerCase()}.`,
    openGraph: {
      title: `${subcategory.name} - ${category.name} - Times Blog`,
      description: subcategory.description || `Explore the latest ${subcategory.name.toLowerCase()} articles`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${subcategory.name} - ${category.name} - Times Blog`,
      description: subcategory.description || `Explore the latest ${subcategory.name.toLowerCase()} articles`,
    },
  };
}

// Data fetching function
async function getSubcategoryData(slug: string, sub: string, searchParams: SubcategoryPageProps['searchParams']) {
  try {
    // Get all categories and find the current one
    const categories = getAllCategories();
    const category = categories.find(c => c.slug === slug);
    const subcategory = category?.subcategories?.find(s => s.slug === sub);
    
    if (!category || !subcategory) {
      return null;
    }

    // Get all articles
    const allArticles = await contentService.getArticles();
    
    // Filter articles by category and subcategory
    let subcategoryArticles = allArticles.filter(article => 
      article.category === category.slug && article.subcategory === subcategory.slug
    );
    
    // Sort articles
    const sortOption = searchParams.sort || 'newest';
    switch (sortOption) {
      case 'oldest':
        subcategoryArticles.sort((a, b) => 
          new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
        );
        break;
      case 'popular':
        // For now, sort by featured status, then by date
        subcategoryArticles.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
        });
        break;
      case 'newest':
      default:
        subcategoryArticles.sort((a, b) => 
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        );
        break;
    }
    
    // Pagination
    const page = parseInt(searchParams.page || '1');
    const articlesPerPage = 12;
    const totalPages = Math.ceil(subcategoryArticles.length / articlesPerPage);
    const startIndex = (page - 1) * articlesPerPage;
    const paginatedArticles = subcategoryArticles.slice(startIndex, startIndex + articlesPerPage);
    
    // Get all subcategories with article counts for sidebar
    const subcategoriesWithCounts = category.subcategories?.map(sub => ({
      ...sub,
      articleCount: allArticles.filter(article => 
        article.category === category.slug && article.subcategory === sub.slug
      ).length
    })).filter(sub => sub.articleCount > 0) || [];
    
    // Get featured articles for this subcategory
    const featuredArticles = subcategoryArticles.filter(article => article.featured).slice(0, 3);
    
    // Get recent articles from other categories for sidebar
    const otherCategoriesArticles = allArticles
      .filter(article => article.category !== category.slug)
      .slice(0, 5);
    
    // Get related articles from same category but different subcategories
    const relatedCategoryArticles = allArticles
      .filter(article => 
        article.category === category.slug && article.subcategory !== subcategory.slug
      )
      .slice(0, 5);
    
    return {
      category,
      subcategory,
      articles: paginatedArticles,
      featuredArticles,
      subcategories: subcategoriesWithCounts,
      otherCategoriesArticles,
      relatedCategoryArticles,
      pagination: {
        currentPage: page,
        totalPages,
        totalArticles: subcategoryArticles.length,
        articlesPerPage,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
      sortOption,
    };
  } catch (error) {
    console.error('Error fetching subcategory data:', error);
    return null;
  }
}

// Subcategory page content component
function SubcategoryPageContent({ 
  subcategoryData 
}: { 
  subcategoryData: NonNullable<Awaited<ReturnType<typeof getSubcategoryData>>> 
}) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-4">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <a href="/" className="hover:text-foreground transition-colors">Home</a>
            <span>/</span>
            <a 
              href={`/category/${subcategoryData.category.slug}`}
              className="hover:text-foreground transition-colors"
            >
              {subcategoryData.category.name}
            </a>
            <span>/</span>
            <span className="text-foreground">{subcategoryData.subcategory.name}</span>
          </nav>
          
          {/* Category Header */}
          <CategoryHeader 
            category={subcategoryData.category}
            subcategory={subcategoryData.subcategory}
            totalArticles={subcategoryData.pagination.totalArticles}
          />
          
          {/* Featured Articles */}
          {subcategoryData.featuredArticles.length > 0 && (
            <section>
              <h2 className="font-serif text-2xl font-bold tracking-tight mb-6">
                Featured {subcategoryData.subcategory.name} Articles
              </h2>
              <ArticleGrid
                articles={subcategoryData.featuredArticles}
                columns={1}
                variant="default"
                showAuthor={true}
                showCategory={false}
                showReadingTime={true}
              />
            </section>
          )}
          
          {/* All Articles */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl font-bold tracking-tight">
                All {subcategoryData.subcategory.name} Articles
              </h2>
              <CategoryPill 
                category={subcategoryData.category.name}
                subcategory={subcategoryData.subcategory.name}
              />
            </div>
            
            {subcategoryData.articles.length > 0 ? (
              <ArticleGrid
                articles={subcategoryData.articles}
                columns={1}
                variant="default"
                showAuthor={true}
                showCategory={false}
                showReadingTime={true}
              />
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  No articles found in this subcategory.
                </p>
              </div>
            )}
          </section>
          
          {/* Related Articles from Same Category */}
          {subcategoryData.relatedCategoryArticles.length > 0 && (
            <section>
              <h2 className="font-serif text-2xl font-bold tracking-tight mb-6">
                More {subcategoryData.category.name} Articles
              </h2>
              <ArticleGrid
                articles={subcategoryData.relatedCategoryArticles}
                columns={1}
                variant="compact"
                showAuthor={true}
                showCategory={true}
                showReadingTime={false}
              />
            </section>
          )}
          
          {/* Pagination */}
          {subcategoryData.pagination.totalPages > 1 && (
            <div className="flex justify-center">
              <nav className="flex items-center space-x-2">
                {subcategoryData.pagination.hasPrevPage && (
                  <a
                    href={`/category/${subcategoryData.category.slug}/${subcategoryData.subcategory.slug}?page=${subcategoryData.pagination.currentPage - 1}`}
                    className="px-3 py-2 text-sm border rounded hover:bg-muted transition-colors"
                  >
                    Previous
                  </a>
                )}
                
                {Array.from({ length: subcategoryData.pagination.totalPages }, (_, i) => i + 1).map(page => (
                  <a
                    key={page}
                    href={`/category/${subcategoryData.category.slug}/${subcategoryData.subcategory.slug}?page=${page}`}
                    className={`px-3 py-2 text-sm border rounded transition-colors ${
                      page === subcategoryData.pagination.currentPage
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted'
                    }`}
                  >
                    {page}
                  </a>
                ))}
                
                {subcategoryData.pagination.hasNextPage && (
                  <a
                    href={`/category/${subcategoryData.category.slug}/${subcategoryData.subcategory.slug}?page=${subcategoryData.pagination.currentPage + 1}`}
                    className="px-3 py-2 text-sm border rounded hover:bg-muted transition-colors"
                  >
                    Next
                  </a>
                )}
              </nav>
            </div>
          )}
        </div>
        
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <CategorySidebar
            category={subcategoryData.category}
            subcategory={subcategoryData.subcategory}
            subcategories={subcategoryData.subcategories}
            otherCategoriesArticles={subcategoryData.otherCategoriesArticles}
            sortOption={subcategoryData.sortOption}
          />
        </div>
      </div>
    </div>
  );
}

// Main subcategory page component
export default async function SubcategoryPage({ params, searchParams }: SubcategoryPageProps) {
  const { slug, sub } = await params;
  const resolvedSearchParams = await searchParams;
  const subcategoryData = await getSubcategoryData(slug, sub, resolvedSearchParams);
  
  if (!subcategoryData) {
    notFound();
  }
  
  return (
    <MainLayout>
      <Suspense fallback={<CategoryLoadingSkeleton />}>
        <SubcategoryPageContent subcategoryData={subcategoryData} />
      </Suspense>
    </MainLayout>
  );
}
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

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    page?: string;
    sort?: 'newest' | 'oldest' | 'popular';
    subcategory?: string;
  }>;
}

// Generate static params for all categories
export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const categories = getAllCategories();
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const categories = getAllCategories();
  const category = categories.find(c => c.slug === slug);

  if (!category) {
    return {
      title: 'Category Not Found',
      description: 'The requested category could not be found.',
    };
  }

  return {
    title: `${category.name} - Times Blog`,
    description: category.description || `Explore the latest ${category.name.toLowerCase()} articles, insights, and analysis from our expert writers.`,
    openGraph: {
      title: `${category.name} - Times Blog`,
      description: category.description || `Explore the latest ${category.name.toLowerCase()} articles`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${category.name} - Times Blog`,
      description: category.description || `Explore the latest ${category.name.toLowerCase()} articles`,
    },
  };
}

// Data fetching function
async function getCategoryData(slug: string, searchParams: CategoryPageProps['searchParams']) {
  try {
    // Get all categories and find the current one
    const categories = getAllCategories();
    const category = categories.find(c => c.slug === slug);
    
    if (!category) {
      return null;
    }

    // Get all articles
    const allArticles = await contentService.getArticles();
    
    // Filter articles by category
    let categoryArticles = allArticles.filter(article => article.category === category.slug);
    
    // Filter by subcategory if specified
    if (searchParams.subcategory) {
      categoryArticles = categoryArticles.filter(article => 
        article.subcategory === searchParams.subcategory
      );
    }
    
    // Sort articles
    const sortOption = searchParams.sort || 'newest';
    switch (sortOption) {
      case 'oldest':
        categoryArticles.sort((a, b) => 
          new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
        );
        break;
      case 'popular':
        // For now, sort by featured status, then by date
        categoryArticles.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
        });
        break;
      case 'newest':
      default:
        categoryArticles.sort((a, b) => 
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        );
        break;
    }
    
    // Pagination
    const page = parseInt(searchParams.page || '1');
    const articlesPerPage = 12;
    const totalPages = Math.ceil(categoryArticles.length / articlesPerPage);
    const startIndex = (page - 1) * articlesPerPage;
    const paginatedArticles = categoryArticles.slice(startIndex, startIndex + articlesPerPage);
    
    // Get subcategories with article counts
    const subcategoriesWithCounts = category.subcategories?.map(sub => ({
      ...sub,
      articleCount: allArticles.filter(article => 
        article.category === category.slug && article.subcategory === sub.slug
      ).length
    })).filter(sub => sub.articleCount > 0) || [];
    
    // Get featured articles for this category
    const featuredArticles = categoryArticles.filter(article => article.featured).slice(0, 3);
    
    // Get recent articles from other categories for sidebar
    const otherCategoriesArticles = allArticles
      .filter(article => article.category !== category.slug)
      .slice(0, 5);
    
    return {
      category,
      articles: paginatedArticles,
      featuredArticles,
      subcategories: subcategoriesWithCounts,
      otherCategoriesArticles,
      pagination: {
        currentPage: page,
        totalPages,
        totalArticles: categoryArticles.length,
        articlesPerPage,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
      sortOption,
      currentSubcategory: searchParams.subcategory || null,
    };
  } catch (error) {
    console.error('Error fetching category data:', error);
    return null;
  }
}

// Category page content component
function CategoryPageContent({ 
  categoryData 
}: { 
  categoryData: NonNullable<Awaited<ReturnType<typeof getCategoryData>>> 
}) {
  return (
     <div className="container mx-auto px-4 py-8">
       <div className="grid gap-6 lg:grid-cols-4">
         {/* Main Content */}
         <div className="lg:col-span-3 space-y-6">
          {/* Category Header */}
          <CategoryHeader 
            category={categoryData.category}
            totalArticles={categoryData.pagination.totalArticles}
            currentSubcategory={categoryData.currentSubcategory}
          />
          
           {/* Featured Articles */}
           {categoryData.featuredArticles.length > 0 && (
             <section>
               <div className="flex items-center gap-4 mb-6">
                 <h2 className="font-serif text-2xl font-bold tracking-tight">
                   Featured {categoryData.currentSubcategory || categoryData.category.name} Articles
                 </h2>
                 <div className="flex-1 h-px bg-border"></div>
               </div>
               <ArticleGrid
                 articles={categoryData.featuredArticles}
                 columns={categoryData.featuredArticles.length === 1 ? 1 : 2}
                 variant="category"
                 showAuthor={true}
                 showCategory={false}
                 showReadingTime={true}
               />
             </section>
           )}
          
           {/* All Articles */}
           <section>
             <div className="flex items-center gap-4 mb-6">
               <h2 className="font-serif text-2xl font-bold tracking-tight">
                 All {categoryData.currentSubcategory || categoryData.category.name} Articles
               </h2>
               <div className="flex-1 h-px bg-border"></div>
               <CategoryPill 
                 category={categoryData.category.name}
                 subcategory={categoryData.currentSubcategory || undefined}
               />
             </div>
             
             {categoryData.articles.length > 0 ? (
               <ArticleGrid
                 articles={categoryData.articles}
                 columns={3}
                 variant="category"
                 showAuthor={true}
                 showCategory={false}
                 showReadingTime={true}
               />
             ) : (
               <div className="text-center py-12">
                 <p className="text-muted-foreground">
                   No articles found in this category.
                 </p>
               </div>
             )}
           </section>
          
          {/* Pagination */}
          {categoryData.pagination.totalPages > 1 && (
            <div className="flex justify-center">
              <nav className="flex items-center space-x-2">
                {categoryData.pagination.hasPrevPage && (
                  <a
                    href={`/category/${categoryData.category.slug}?page=${categoryData.pagination.currentPage - 1}`}
                    className="px-3 py-2 text-sm border rounded hover:bg-muted transition-colors"
                  >
                    Previous
                  </a>
                )}
                
                {Array.from({ length: categoryData.pagination.totalPages }, (_, i) => i + 1).map(page => (
                  <a
                    key={page}
                    href={`/category/${categoryData.category.slug}?page=${page}`}
                    className={`px-3 py-2 text-sm border rounded transition-colors ${
                      page === categoryData.pagination.currentPage
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted'
                    }`}
                  >
                    {page}
                  </a>
                ))}
                
                {categoryData.pagination.hasNextPage && (
                  <a
                    href={`/category/${categoryData.category.slug}?page=${categoryData.pagination.currentPage + 1}`}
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
            category={categoryData.category}
            subcategories={categoryData.subcategories}
            otherCategoriesArticles={categoryData.otherCategoriesArticles}
            currentSubcategory={categoryData.currentSubcategory}
            sortOption={categoryData.sortOption}
          />
        </div>
      </div>
    </div>
  );
}

// Main category page component
export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const categoryData = await getCategoryData(slug, resolvedSearchParams);
  
  if (!categoryData) {
    notFound();
  }
  
  return (
    <MainLayout>
      <Suspense fallback={<CategoryLoadingSkeleton />}>
        <CategoryPageContent categoryData={categoryData} />
      </Suspense>
    </MainLayout>
  );
}
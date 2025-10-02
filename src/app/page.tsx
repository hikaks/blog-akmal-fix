import { MainLayout } from '@/components/layout/main-layout';
import {
  HeroSection,
  WellSection,
  TrendingSection,
  NewsGridSection,
  CategoryGrid,
  ArticleGrid,
  NewsletterSection,
  HeroSkeleton,
  TrendingSkeleton,
  CategoryGridSkeleton,
  ArticleGridSkeleton,
  NewsletterSkeleton
} from '@/components/home';
import { contentService } from '@/lib/content-service';
import { getAllCategories } from '@/lib/content';
import { generatePageMetadata, generateBreadcrumbStructuredData } from '@/lib/seo/metadata';
import { Article, Category } from '@/types/content';
import { Suspense } from 'react';
import type { Metadata } from 'next';

// SEO metadata for homepage
export const metadata: Metadata = generatePageMetadata(
  'Professional Blog - Expert Insights & Analysis',
  'Discover expert insights, in-depth analysis, and thought-provoking content from industry leaders across technology, politics, business, science, and culture.',
  '/',
  {
    keywords: ['expert insights', 'analysis', 'technology', 'politics', 'business', 'science', 'culture', 'professional blog'],
    type: 'website',
  }
);

// Data fetching function
async function getHomepageData() {
  try {
    // Get validated content
    const articles = await contentService.getArticles();
    const categories = getAllCategories();
    
    // Get featured article for hero section
    const featuredArticle = articles.find(article => article.featured) || articles[0];
    
    // Get trending articles (top 5 recent articles)
    const trendingArticles = articles.slice(0, 5);

    // Get articles for Well section (next 12 articles after trending)
    const wellArticles = articles.slice(5, 17);

    // Get articles for News Grid (1 featured + 10 regular = 11 total for The Athletic layout)
    const newsArticles = articles.slice(17, 28);

    // Group articles by category for category grid
    const articlesByCategory: Record<string, Article[]> = {};
    articles.forEach(article => {
      if (!articlesByCategory[article.category]) {
        articlesByCategory[article.category] = [];
      }
      articlesByCategory[article.category].push(article);
    });
    
    // Sort articles in each category by publication date
    Object.keys(articlesByCategory).forEach(category => {
      articlesByCategory[category].sort((a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    });

    // Prepare data for ArticleGrid
    // Main articles: First 6 articles (excluding featured, trending, and news grid)
    const allArticles = [...articles];
    const mainArticles = allArticles
      .filter(article => article.slug !== featuredArticle?.slug)
      .filter(article => !trendingArticles.some(trending => trending.slug === article.slug))
      .filter(article => !newsArticles.some(news => news.slug === article.slug))
      .slice(0, 6);

    // Sidebar articles: Next 5 articles (popular/recent)
    const sidebarArticles = allArticles
      .filter(article => article.slug !== featuredArticle?.slug)
      .filter(article => !trendingArticles.some(trending => trending.slug === article.slug))
      .filter(article => !newsArticles.some(news => news.slug === article.slug))
      .filter(article => !mainArticles.some(main => main.slug === article.slug))
      .slice(0, 5);

  return {
      featuredArticle,
      trendingArticles,
      wellArticles,
      newsArticles,
      categories,
      articlesByCategory,
      mainArticles,
      sidebarArticles,
      totalArticles: articles.length
    };
  } catch (error) {
    console.error('Error fetching homepage data:', error);
    
    // Fallback to empty data
    return {
      featuredArticle: null,
      trendingArticles: [],
      wellArticles: [],
      newsArticles: [],
      categories: [],
      articlesByCategory: {},
      mainArticles: [],
      sidebarArticles: [],
      totalArticles: 0
    };
  }
}

// Homepage content component
function HomepageContent() {
  return (
    <Suspense fallback={<div>Loading homepage...</div>}>
      <HomepageContentAsync />
    </Suspense>
  );
}

async function HomepageContentAsync() {
  const {
    featuredArticle,
    trendingArticles,
    wellArticles,
    newsArticles,
    categories,
    articlesByCategory,
    mainArticles,
    sidebarArticles,
    totalArticles
  } = await getHomepageData();

  // Structured data for homepage
  const breadcrumbStructuredData = generateBreadcrumbStructuredData([
    { name: 'Home', url: '/' }
  ]);

  return (
    <main 
      id="main-content"
      className="min-h-screen"
      role="main"
      aria-label="Homepage content"
    >
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData, null, 2),
        }}
      />

      {/* Hero Section */}
      <section aria-labelledby="hero-heading">
        <Suspense fallback={<HeroSkeleton />}>
          {featuredArticle ? (
            <HeroSection featuredArticle={featuredArticle} />
          ) : (
            <HeroSkeleton />
          )}
        </Suspense>
      </section>

      {/* News Grid Section */}
      <section aria-labelledby="latest-news-heading">
        <Suspense fallback={<TrendingSkeleton />}>
          {newsArticles.length > 0 ? (
            <NewsGridSection articles={newsArticles} />
          ) : (
            <TrendingSkeleton />
          )}
        </Suspense>
      </section>

      {/* Section Divider */}
      <div className="border-t border-border/30"></div>

      {/* Category Grid */}
      <section aria-labelledby="categories-heading">
        <Suspense fallback={<CategoryGridSkeleton />}>
          {categories.length > 0 ? (
            <CategoryGrid
              categories={categories}
              articlesByCategory={articlesByCategory}
            />
          ) : (
            <CategoryGridSkeleton />
          )}
        </Suspense>
      </section>

      {/* Trending Section */}
      <section aria-labelledby="trending-heading">
        <Suspense fallback={<TrendingSkeleton />}>
          {trendingArticles.length > 0 ? (
            <TrendingSection
              articles={trendingArticles}
              maxArticles={5}
            />
          ) : (
            <TrendingSkeleton />
          )}
        </Suspense>
      </section>

      {/* Section Divider */}
      <div className="border-t border-border/30"></div>

      {/* Article Grid - Latest Articles */}
      <section aria-labelledby="latest-articles-heading">
        <Suspense fallback={<ArticleGridSkeleton />}>
          {(mainArticles.length > 0 || sidebarArticles.length > 0) ? (
            <ArticleGrid
              mainArticles={mainArticles}
              sidebarArticles={sidebarArticles}
            />
          ) : (
            <ArticleGridSkeleton />
          )}
        </Suspense>
      </section>

      {/* Well Section */}
      <section aria-labelledby="well-heading">
        <Suspense fallback={<TrendingSkeleton />}>
          {wellArticles.length > 0 ? (
            <WellSection articles={wellArticles} />
          ) : (
            <TrendingSkeleton />
          )}
        </Suspense>
      </section>

      {/* Newsletter Section */}
      <section aria-labelledby="newsletter-heading">
        <Suspense fallback={<NewsletterSkeleton />}>
          <NewsletterSection />
        </Suspense>
      </section>

      {/* Statistics Section */}
      {totalArticles > 0 && (
        <section 
          className="py-16 border-t"
          aria-labelledby="statistics-heading"
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 id="statistics-heading" className="font-serif text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Our Impact
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Trusted by readers worldwide for quality journalism and insightful analysis.
              </p>
            </div>
            <div 
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
              role="list"
              aria-label="Website statistics"
            >
              {[
                { 
                  value: totalArticles.toString(), 
                  label: 'Articles Published',
                  description: 'In-depth analysis and reporting'
                },
                { 
                  value: categories.length.toString(), 
                  label: 'Categories',
                  description: 'Comprehensive coverage areas'
                },
                { 
                  value: '24/7', 
                  label: 'Updates',
                  description: 'Always fresh content'
                },
                { 
                  value: '100K+', 
                  label: 'Readers',
                  description: 'Global community'
                }
              ].map((stat, index) => (
                <div 
                  key={stat.label} 
                  className="text-center"
                  role="listitem"
                >
                  <div className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="font-semibold text-lg mb-1">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.description}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Fallback for empty state */}
      {totalArticles === 0 && (
        <section 
          className="py-24 text-center"
          aria-labelledby="welcome-heading"
        >
          <div className="container mx-auto px-4">
            <h1 id="welcome-heading" className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Welcome to Professional Blog
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              We're preparing amazing content for you. Please check back soon for the latest articles 
              and insights from our team of expert writers.
            </p>
            <div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              role="list"
              aria-label="Platform features"
            >
              <div 
                className="p-6 border rounded-lg"
                role="listitem"
              >
                <h3 className="font-serif text-2xl font-semibold mb-2">Modern Design</h3>
                <p className="text-muted-foreground">Clean typography with professional authority</p>
              </div>
              <div 
                className="p-6 border rounded-lg"
                role="listitem"
              >
                <h3 className="font-serif text-2xl font-semibold mb-2">Responsive</h3>
                <p className="text-muted-foreground">Optimized for all devices and screen sizes</p>
              </div>
              <div 
                className="p-6 border rounded-lg"
                role="listitem"
              >
                <h3 className="font-serif text-2xl font-semibold mb-2">Dark Mode</h3>
                <p className="text-muted-foreground">Elegant light and dark theme support</p>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default function Home() {
  return (
    <MainLayout>
      <HomepageContent />
    </MainLayout>
  );
}
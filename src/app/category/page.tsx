import { MainLayout } from '@/components/layout/main-layout';
import { getAllCategories } from '@/lib/content';
import { contentService } from '@/lib/content-service';
import { Category, Article } from '@/types/content';
import { Metadata } from 'next';
import { Suspense } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, FileText, Calendar } from 'lucide-react';
import Link from 'next/link';

// Generate metadata for SEO
export const metadata: Metadata = {
  title: 'All Categories - Times Blog',
  description: 'Browse all categories on Times Blog and explore our comprehensive coverage of politics, business, technology, science, health, and culture.',
  openGraph: {
    title: 'All Categories - Times Blog',
    description: 'Browse all categories on Times Blog and explore our comprehensive coverage.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All Categories - Times Blog',
    description: 'Browse all categories on Times Blog and explore our comprehensive coverage.',
  },
};

// Data fetching function
async function getCategoriesData() {
  try {
    const categories = getAllCategories();
    const allArticles = await contentService.getArticles();
    
    // Calculate article counts for each category
    const categoriesWithCounts = categories.map(category => {
      const categoryArticles = allArticles.filter(article => article.category === category.slug);
      const subcategoriesWithCounts = category.subcategories?.map(sub => ({
        ...sub,
        articleCount: allArticles.filter(article => 
          article.category === category.slug && article.subcategory === sub.slug
        ).length
      })).filter(sub => sub.articleCount > 0) || [];
      
      // Get latest article for this category
      const latestArticle = categoryArticles.length > 0 
        ? categoryArticles.reduce((latest, article) => 
            new Date(article.publishedAt) > new Date(latest.publishedAt) ? article : latest
          )
        : null;
      
      return {
        ...category,
        articleCount: categoryArticles.length,
        subcategories: subcategoriesWithCounts,
        latestArticle,
      };
    });
    
    // Sort categories by article count (descending)
    categoriesWithCounts.sort((a, b) => b.articleCount - a.articleCount);
    
    return {
      categories: categoriesWithCounts,
      totalArticles: allArticles.length,
      totalSubcategories: categoriesWithCounts.reduce((total, cat) => total + cat.subcategories.length, 0),
    };
  } catch (error) {
    console.error('Error fetching categories data:', error);
    return {
      categories: [],
      totalArticles: 0,
      totalSubcategories: 0,
    };
  }
}

// Categories page content component
async function CategoriesPageContent() {
  const { categories, totalArticles, totalSubcategories } = await getCategoriesData();
  
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Browse Categories
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Explore our comprehensive coverage across politics, business, technology, science, health, and culture. 
          Find expert analysis and insights on topics that matter to you.
        </p>
      </div>
      
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center mb-2">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <div className="font-serif text-3xl font-bold text-primary mb-1">
              {totalArticles}
            </div>
            <div className="text-sm text-muted-foreground">
              Total Articles
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
            <div className="font-serif text-3xl font-bold text-primary mb-1">
              {categories.length}
            </div>
            <div className="text-sm text-muted-foreground">
              Categories
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center mb-2">
              <Calendar className="h-8 w-8 text-primary" />
            </div>
            <div className="font-serif text-3xl font-bold text-primary mb-1">
              {totalSubcategories}
            </div>
            <div className="text-sm text-muted-foreground">
              Subcategories
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Categories Grid */}
      {categories.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Card key={category.slug} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-serif text-xl group-hover:text-primary transition-colors">
                    <Link href={`/category/${category.slug}`}>
                      {category.name}
                    </Link>
                  </CardTitle>
                  <Badge variant="secondary" className="text-sm">
                    {category.articleCount} {category.articleCount === 1 ? 'Article' : 'Articles'}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {category.description}
                </p>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Latest Article */}
                {category.latestArticle && (
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <div className="text-xs text-muted-foreground mb-2">Latest Article</div>
                    <Link 
                      href={`/post/${category.latestArticle.slug}`}
                      className="group/article block"
                    >
                      <h4 className="font-medium text-sm line-clamp-2 group-hover/article:text-primary transition-colors mb-2">
                        {category.latestArticle.title}
                      </h4>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{category.latestArticle.author}</span>
                        <span>{new Date(category.latestArticle.publishedAt).toLocaleDateString()}</span>
                      </div>
                    </Link>
                  </div>
                )}
                
                {/* Subcategories */}
                {category.subcategories.length > 0 && (
                  <div>
                    <div className="text-xs text-muted-foreground mb-2">
                      Subcategories ({category.subcategories.length})
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {category.subcategories.slice(0, 3).map((sub) => (
                        <Link
                          key={sub.slug}
                          href={`/category/${category.slug}/${sub.slug}`}
                          className="inline-flex items-center px-2 py-1 rounded text-xs bg-muted hover:bg-muted/80 transition-colors"
                        >
                          {sub.name}
                        </Link>
                      ))}
                      {category.subcategories.length > 3 && (
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-muted">
                          +{category.subcategories.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                )}
                
                {/* View All Button */}
                <Button variant="outline" className="w-full" asChild>
                  <Link href={`/category/${category.slug}`}>
                    <span>View all {category.name.toLowerCase()} articles</span>
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No categories found. Check back soon for new content.
          </p>
        </div>
      )}
    </div>
  );
}

// Main categories page component
export default async function CategoriesPage() {
  return (
    <MainLayout>
      <Suspense fallback={<div>Loading categories...</div>}>
        <CategoriesPageContent />
      </Suspense>
    </MainLayout>
  );
}
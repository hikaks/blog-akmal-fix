Error: Cannot read properties of undefined (reading 'slug')

src\components\blog\ArticleCard.tsx (73:49) @ ArticleCard


  71 |       )}
  72 |       role="article"
> 73 |       aria-labelledby={`article-title-${article.slug}`}
     |                                                 ^
  74 |       aria-describedby={`article-meta-${article.slug}`}
  75 |     >
  76 |       {/* Image */}
Call Stack
3

ArticleCard
src\components\blog\ArticleCard.tsx (73:49)
eval
rsc:/Server/webpack-internal:///(rsc)/src/app/post/%5Bslug%5D/page.tsx (759:152)
PostPage
rsc:/Server/webpack-internal:///(rsc)/src/app/post/%5Bslug%5D/page.tsx (759:55)
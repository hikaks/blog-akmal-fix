# Modern Blog Platform

A feature-rich, modern blog platform built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

### Core Features
- **📝 MDX Content Management** - Write posts in MDX with full React component support
- **🎨 Modern UI** - Beautiful, responsive design with shadcn/ui components
- **🌙 Dark Mode** - Complete dark/light theme support with system preference detection
- **📱 Responsive Design** - Mobile-first approach, works perfectly on all devices
- **🔍 Advanced Search** - Real-time search with filtering and suggestions
- **♿ Accessibility** - WCAG 2.1 AA compliant with full keyboard navigation

### Content Features
- **📂 Categories & Tags** - Organize content with hierarchical categories and tags
- **👥 Author Profiles** - Multi-author support with detailed author pages
- **💬 Comments System** - Nested comments with likes and replies
- **📡 RSS Feed** - Automatic RSS generation for subscribers
- **🔗 Social Sharing** - Built-in sharing to all major social platforms

### Technical Features
- **⚡ Performance Optimized** - Image optimization, lazy loading, and caching
- **🔍 SEO Ready** - Complete SEO optimization with structured data
- **🛡️ Type Safe** - Full TypeScript coverage with strict mode
- **🔧 Error Handling** - Comprehensive error boundaries and fallbacks
- **📊 Performance Monitoring** - Built-in performance metrics and monitoring

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Content**: MDX
- **Deployment**: Vercel, Docker

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/modern-blog-platform.git
   cd modern-blog-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your configuration:
   ```env
   NEXT_PUBLIC_SITE_URL=https://yourblog.com
   NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (main)/            # Main pages
│   ├── api/               # API routes
│   ├── blog/              # Blog posts
│   ├── categories/        # Category pages
│   ├── tags/              # Tag pages
│   ├── authors/           # Author pages
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── blog/             # Blog-specific components
│   ├── layout/           # Layout components
│   └── providers/        # Context providers
├── lib/                  # Utility libraries
├── content/              # MDX content
├── types/                # TypeScript types
└── styles/               # Global styles
```

## 📝 Content Management

### Adding Blog Posts

1. Create a new MDX file in `content/blog/`
2. Add front matter with metadata:
   ```yaml
   ---
   title: "Your Post Title"
   excerpt: "Brief description"
   publishedAt: "2024-01-15"
   author: "author-slug"
   category: "category-slug"
   tags: ["tag1", "tag2"]
   status: "published"
   ---
   ```

3. Write your content in MDX format
4. The post will be automatically available at `/blog/your-post-slug`

### Managing Authors

Create author files in `content/authors/`:
```yaml
---
name: "Author Name"
email: "author@example.com"
bio: "Author biography"
avatar: "/images/authors/author.jpg"
website: "https://authorwebsite.com"
twitter: "authortwitter"
---
```

### Creating Categories

Define categories in `content/categories/`:
```yaml
---
name: "Technology"
description: "Posts about technology"
slug: "tech"
color: "blue"
---
```

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Configure environment variables
3. Deploy automatically on push to main branch

### Docker

1. **Build the image**
   ```bash
   docker build -t modern-blog-platform .
   ```

2. **Run with Docker Compose**
   ```bash
   docker-compose up -d
   ```

### Manual Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SITE_URL` | Your site URL | Yes |
| `NEXT_PUBLIC_ANALYTICS_ID` | Google Analytics ID | No |

### Next.js Configuration

Edit `next.config.js` for advanced configuration:
- Image domains
- Redirects
- Rewrites
- Headers

## 🧪 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks

### Code Quality

This project uses:
- **ESLint** for code linting
- **TypeScript** for type safety
- **Prettier** for code formatting

### Performance Monitoring

The app includes built-in performance monitoring:
- Press `Ctrl+Shift+P` to toggle performance metrics
- Lighthouse CI integration
- Core Web Vitals tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI components
- [Radix UI](https://www.radix-ui.com/) - Low-level UI primitives
- [Lucide](https://lucide.dev/) - Beautiful icons

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the documentation
- Join our community discussions

---

Built with ❤️ using modern web technologies
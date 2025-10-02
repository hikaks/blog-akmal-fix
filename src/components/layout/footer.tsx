import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'News',
      links: [
        { name: 'Politics', href: '/category/politics' },
        { name: 'Business', href: '/category/business' },
        { name: 'Technology', href: '/category/technology' },
        { name: 'Science', href: '/category/science' },
      ],
    },
    {
      title: 'Life',
      links: [
        { name: 'Health', href: '/category/health' },
        { name: 'Culture', href: '/category/culture' },
        { name: 'Opinion', href: '/category/opinion' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Search', href: '/search' },
        { name: 'Archives', href: '/archives' },
        { name: 'Newsletter', href: '/newsletter' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
        { name: 'Careers', href: '/careers' },
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Service', href: '/terms' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { name: 'Newsletter', href: '/newsletter' },
        { name: 'RSS Feed', href: '/rss' },
        { name: 'Twitter', href: 'https://twitter.com' },
        { name: 'Facebook', href: 'https://facebook.com' },
      ],
    },
  ];

  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-serif text-lg font-semibold mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between space-y-4 md:flex-row">
          <div className="flex items-center space-x-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-primary-foreground">
              <span className="text-xs font-bold">NY</span>
            </div>
            <span className="text-sm text-muted-foreground">
              © {currentYear} Times Blog. All rights reserved.
            </span>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>A modern blog inspired by journalistic excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
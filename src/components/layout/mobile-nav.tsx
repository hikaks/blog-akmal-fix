'use client';

import Link from 'next/link';
import { X, Search, User, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ThemeToggle } from '@/components/theme-toggle';
import { CategoryNav } from './category-nav';
import { useState } from 'react';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const primaryNav = [
    { name: 'Home', href: '/', icon: null },
    { name: 'Categories', href: '/category', icon: null },
    { name: 'About', href: '/about', icon: null },
  ];

  const secondaryNav = [
    { name: 'Search', href: '/search', icon: Search },
    { name: 'Authors', href: '/authors', icon: User },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  if (!isOpen) return null;

  return (
    <div className="lg:hidden fixed inset-0 z-50 bg-background">
      <div className="flex flex-col h-full">
        {/* Mobile Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <Link href="/" className="flex items-center space-x-2" onClick={onClose}>
            <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground">
              <span className="text-sm font-bold">NY</span>
            </div>
            <span className="font-serif text-xl font-bold">
              Times Blog
            </span>
          </Link>
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Search Section */}
        <div className="p-4 border-b">
          {isSearchOpen ? (
            <div className="space-y-2">
              <Input
                type="search"
                placeholder="Search articles, authors, topics..."
                className="w-full"
                autoFocus
                onBlur={() => setIsSearchOpen(false)}
              />
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={() => setIsSearchOpen(false)}>
                  Cancel
                </Button>
                <Button size="sm">
                  Search
                </Button>
              </div>
            </div>
          ) : (
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search className="h-4 w-4 mr-2" />
              Search articles...
            </Button>
          )}
        </div>

        {/* Mobile Navigation */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-6">
            {/* Primary Links */}
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
                Navigation
              </h3>
              <nav className="space-y-1">
                {primaryNav.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center space-x-3 px-3 py-3 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground rounded-md"
                    onClick={onClose}
                  >
                    {item.icon && <item.icon className="h-4 w-4" />}
                    <span>{item.name}</span>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
                Categories
              </h3>
              <CategoryNav variant="vertical" />
            </div>

            {/* Secondary Links */}
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
                More
              </h3>
              <nav className="space-y-1">
                {secondaryNav.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center space-x-3 px-3 py-3 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground rounded-md"
                    onClick={onClose}
                  >
                    {item.icon && <item.icon className="h-4 w-4" />}
                    <span>{item.name}</span>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Newsletter Signup */}
            <div className="border-t pt-6">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
                Stay Updated
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get the latest articles delivered to your inbox
              </p>
              <Button className="w-full">
                Subscribe to Newsletter
              </Button>
            </div>

            {/* Social Links */}
            <div className="border-t pt-6">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
                Follow Us
              </h3>
              <div className="flex space-x-4">
                <Button variant="outline" size="sm" asChild>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                    Twitter
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                    Facebook
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Footer */}
        <div className="border-t p-4">
          <div className="text-center text-xs text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Times Blog</p>
            <div className="mt-2 space-x-4">
              <Link href="/privacy" className="hover:text-foreground" onClick={onClose}>
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-foreground" onClick={onClose}>
                Terms
              </Link>
              <Link href="/contact" className="hover:text-foreground" onClick={onClose}>
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
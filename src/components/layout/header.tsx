'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { CategoryNav } from './category-nav';
import { MobileNav } from './mobile-nav';
import { useState, useEffect, useRef } from 'react';
import { SearchButton } from '@/components/blog/search';

// Simple aria labels
const ariaLabels = {
  menu: 'Toggle navigation menu',
  theme: 'Toggle color theme',
};

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);

  const primaryNav = [
    { name: 'Home', href: '/', description: 'Navigate to homepage' },
    { name: 'Categories', href: '/category', description: 'Browse all categories' },
    { name: 'Authors', href: '/authors', description: 'Browse all authors' },
    { name: 'About', href: '/about', description: 'Learn about our blog' },
  ];

  // Handle mobile menu accessibility
  useEffect(() => {
    // Restore focus to menu button when mobile menu closes
    if (!isMobileMenuOpen && mobileMenuButtonRef.current) {
      mobileMenuButtonRef.current.focus();
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <header 
        className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
        role="banner"
      >
        <div className="container mx-auto px-4">
          {/* Top Bar */}
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link 
              href="/" 
              className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded"
              aria-label="Times Blog - Home"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground" aria-hidden="true">
                <span className="text-sm font-bold">NY</span>
              </div>
              <span className="hidden font-serif text-xl font-bold sm:inline-block">
                Times Blog
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav 
              className="hidden lg:flex items-center space-x-6"
              role="navigation"
              aria-label="Main navigation"
            >
              {primaryNav.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium transition-colors hover:text-primary/80 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded px-2 py-1"
                  aria-describedby={`nav-desc-${item.name}`}
                >
                  {item.name}
                  <span id={`nav-desc-${item.name}`} className="sr-only">
                    {item.description}
                  </span>
                </Link>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-2" role="group" aria-label="Site actions">
              {/* Search Button - Using SearchModal */}
              <SearchButton />

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Mobile Menu */}
              <Button
                ref={mobileMenuButtonRef}
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label={ariaLabels.menu}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Category Navigation - Desktop */}
      <div className="hidden lg:block">
        <CategoryNav />
      </div>

      {/* Mobile Navigation */}
      <MobileNav 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />
    </>
  );
}
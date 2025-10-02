/**
 * Accessibility utilities and helpers
 */

// ARIA label generators
export const ariaLabels = {
  // Navigation
  menu: 'Toggle navigation menu',
  search: 'Search articles',
  theme: 'Toggle color theme',
  language: 'Select language',
  
  // Content
  article: {
    readMore: 'Read full article',
    bookmark: 'Bookmark article',
    share: 'Share article',
    like: 'Like article',
    comment: 'Comment on article',
  },
  
  // Media
  image: {
    loading: 'Image loading',
    loaded: 'Image loaded',
    error: 'Failed to load image',
  },
  
  // Forms
  form: {
    required: 'This field is required',
    invalid: 'Please enter a valid value',
    success: 'Field is valid',
    loading: 'Loading...',
  },
  
  // Interactive elements
  button: {
    close: 'Close',
    open: 'Open',
    expand: 'Expand',
    collapse: 'Collapse',
    previous: 'Previous',
    next: 'Next',
    play: 'Play',
    pause: 'Pause',
  },
  
  // Status
  status: {
    loading: 'Loading content',
    error: 'An error occurred',
    success: 'Operation successful',
    noResults: 'No results found',
  },
};

// Keyboard navigation helpers
export const keyboard = {
  // Common keyboard shortcuts
  keys: {
    ENTER: 'Enter',
    SPACE: ' ',
    ESCAPE: 'Escape',
    TAB: 'Tab',
    ARROW_UP: 'ArrowUp',
    ARROW_DOWN: 'ArrowDown',
    ARROW_LEFT: 'ArrowLeft',
    ARROW_RIGHT: 'ArrowRight',
    HOME: 'Home',
    END: 'End',
    PAGE_UP: 'PageUp',
    PAGE_DOWN: 'PageDown',
  },
  
  // Check if key matches
  isKey: (event: KeyboardEvent, key: string): boolean => {
    return event.key === key;
  },
  
  // Check if key is navigation key
  isNavigationKey: (event: KeyboardEvent): boolean => {
    return [
      keyboard.keys.ARROW_UP,
      keyboard.keys.ARROW_DOWN,
      keyboard.keys.ARROW_LEFT,
      keyboard.keys.ARROW_RIGHT,
      keyboard.keys.HOME,
      keyboard.keys.END,
      keyboard.keys.PAGE_UP,
      keyboard.keys.PAGE_DOWN,
    ].includes(event.key);
  },
  
  // Check if key is activation key
  isActivationKey: (event: KeyboardEvent): boolean => {
    return [keyboard.keys.ENTER, keyboard.keys.SPACE].includes(event.key);
  },
  
  // Check if key is escape key
  isEscapeKey: (event: KeyboardEvent): boolean => {
    return event.key === keyboard.keys.ESCAPE;
  },
};

// Focus management
export const focus = {
  // Trap focus within a container
  trapFocus: (container: HTMLElement): (() => void) => {
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ) as NodeListOf<HTMLElement>;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    const handleTabKey = (e: KeyboardEvent) => {
      if (keyboard.isKey(e, keyboard.keys.TAB)) {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };
    
    container.addEventListener('keydown', handleTabKey);
    
    // Focus first element
    if (firstElement) {
      firstElement.focus();
    }
    
    // Return cleanup function
    return () => {
      container.removeEventListener('keydown', handleTabKey);
    };
  },
  
  // Restore focus to previous element
  restoreFocus: (element: HTMLElement): void => {
    element.focus();
  },
  
  // Check if element is focusable
  isFocusable: (element: HTMLElement): boolean => {
    const tagName = element.tagName.toLowerCase();
    const isFocusableTag = ['button', 'a', 'input', 'select', 'textarea'].includes(tagName);
    const hasTabIndex = element.hasAttribute('tabindex') && element.getAttribute('tabindex') !== '-1';
    const isDisabled = element.hasAttribute('disabled') || element.getAttribute('aria-disabled') === 'true';
    
    return (isFocusableTag || hasTabIndex) && !isDisabled;
  },
};

// Screen reader announcements
export const announce = {
  // Create live region for announcements
  createLiveRegion: (): HTMLElement => {
    const region = document.createElement('div');
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('aria-atomic', 'true');
    region.style.position = 'absolute';
    region.style.left = '-10000px';
    region.style.width = '1px';
    region.style.height = '1px';
    region.style.overflow = 'hidden';
    document.body.appendChild(region);
    return region;
  },
  
  // Announce message to screen readers
  message: (message: string, priority: 'polite' | 'assertive' = 'polite'): void => {
    let region = document.querySelector('[aria-live]') as HTMLElement;
    
    if (!region) {
      region = announce.createLiveRegion();
    }
    
    region.setAttribute('aria-live', priority);
    region.textContent = message;
    
    // Clear after announcement
    setTimeout(() => {
      region.textContent = '';
    }, 1000);
  },
  
  // Announce page changes
  pageChange: (title: string): void => {
    announce.message(`Page changed to: ${title}`);
  },
  
  // Announce form errors
  formError: (errors: string[]): void => {
    const message = `Form has ${errors.length} error${errors.length > 1 ? 's' : ''}: ${errors.join(', ')}`;
    announce.message(message, 'assertive');
  },
};

// Color contrast utilities
export const color = {
  // Calculate relative luminance
  getLuminance: (rgb: [number, number, number]): number => {
    const [r, g, b] = rgb.map(val => {
      val = val / 255;
      return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  },
  
  // Calculate contrast ratio
  getContrastRatio: (color1: string, color2: string): number => {
    const hexToRgb = (hex: string): [number, number, number] => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? [
        parseInt(result[1], 16),
        parseInt(result[2], 16),
        parseInt(result[3], 16)
      ] : [0, 0, 0];
    };
    
    const lum1 = color.getLuminance(hexToRgb(color1));
    const lum2 = color.getLuminance(hexToRgb(color2));
    
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    
    return (brightest + 0.05) / (darkest + 0.05);
  },
  
  // Check if contrast meets WCAG standards
  meetsWCAG: (contrast: number, level: 'AA' | 'AAA' = 'AA', size: 'normal' | 'large' = 'normal'): boolean => {
    const thresholds = {
      AA: { normal: 4.5, large: 3.0 },
      AAA: { normal: 7.0, large: 4.5 },
    };
    
    return contrast >= thresholds[level][size];
  },
};

// Skip link utilities
export const skipLink = {
  // Create skip link
  create: (targetId: string, text: string = 'Skip to main content'): HTMLElement => {
    const link = document.createElement('a');
    link.href = `#${targetId}`;
    link.textContent = text;
    link.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-ring';
    return link;
  },
  
  // Initialize skip links
  init: (): void => {
    const skipLinkElement = skipLink.create('main-content');
    document.body.insertBefore(skipLinkElement, document.body.firstChild);
  },
};

// Reduced motion utilities
export const motion = {
  // Check if user prefers reduced motion
  prefersReduced: (): boolean => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },
  
  // Get animation duration based on preference
  getDuration: (normalDuration: number): number => {
    return motion.prefersReduced() ? 0 : normalDuration;
  },
  
  // Apply reduced motion styles
  applyReducedMotion: (): void => {
    if (motion.prefersReduced()) {
      document.documentElement.style.setProperty('--motion-duration', '0ms');
      document.documentElement.classList.add('reduce-motion');
    }
  },
};

// Touch target utilities
export const touch = {
  // Check if element meets minimum touch target size (44x44px)
  meetsMinimumSize: (element: HTMLElement): boolean => {
    const rect = element.getBoundingClientRect();
    return rect.width >= 44 && rect.height >= 44;
  },
  
  // Ensure minimum touch target size
  ensureMinimumSize: (element: HTMLElement): void => {
    if (!touch.meetsMinimumSize(element)) {
      const rect = element.getBoundingClientRect();
      const currentWidth = rect.width;
      const currentHeight = rect.height;
      
      if (currentWidth < 44) {
        element.style.minWidth = '44px';
        element.style.minHeight = `${Math.max(44, currentHeight)}px`;
      } else if (currentHeight < 44) {
        element.style.minHeight = '44px';
        element.style.minWidth = `${Math.max(44, currentWidth)}px`;
      }
    }
  },
};

// Heading hierarchy utilities
export const headings = {
  // Check heading hierarchy
  checkHierarchy: (): { valid: boolean; errors: string[] } => {
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    const errors: string[] = [];
    let previousLevel = 0;
    
    headings.forEach((heading, index) => {
      const currentLevel = parseInt(heading.tagName.substring(1));
      
      if (index === 0 && currentLevel !== 1) {
        errors.push('First heading should be h1');
      }
      
      if (currentLevel > previousLevel + 1) {
        errors.push(`Heading level skipped: h${previousLevel} to h${currentLevel}`);
      }
      
      previousLevel = currentLevel;
    });
    
    return { valid: errors.length === 0, errors };
  },
  
  // Generate table of contents
  generateTOC: (): { level: number; text: string; id: string }[] => {
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    const toc: { level: number; text: string; id: string }[] = [];
    
    headings.forEach(heading => {
      const level = parseInt(heading.tagName.substring(1));
      const text = heading.textContent || '';
      const id = heading.id || `heading-${toc.length + 1}`;
      
      if (!heading.id) {
        heading.id = id;
      }
      
      toc.push({ level, text, id });
    });
    
    return toc;
  },
};

// Initialize accessibility features
export const initAccessibility = (): void => {
  // Initialize skip links
  skipLink.init();
  
  // Apply reduced motion
  motion.applyReducedMotion();
  
  // Add keyboard navigation support
  document.addEventListener('keydown', (e) => {
    // Escape key handling
    if (keyboard.isEscapeKey(e)) {
      // Close modals, dropdowns, etc.
      const activeElement = document.activeElement as HTMLElement;
      if (activeElement && activeElement.getAttribute('aria-expanded') === 'true') {
        activeElement.click();
      }
    }
  });
  
  // Announce page changes for SPAs
  let currentTitle = document.title;
  const observer = new MutationObserver(() => {
    if (document.title !== currentTitle) {
      announce.pageChange(document.title);
      currentTitle = document.title;
    }
  });
  
  observer.observe(document.querySelector('title')!, { childList: true });
};
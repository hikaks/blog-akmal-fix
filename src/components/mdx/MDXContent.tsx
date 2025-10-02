import { MDXRemote } from 'next-mdx-remote/rsc';
import { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

interface MDXContentProps {
  content: string;
}

const components = {
  h1: ({ className, ...props }: ComponentProps<'h1'>) => (
    <h1 className={cn('text-3xl font-bold mt-8 mb-4 first:mt-0', className)} {...props} />
  ),
  h2: ({ className, ...props }: ComponentProps<'h2'>) => (
    <h2 className={cn('text-2xl font-semibold mt-8 mb-4', className)} {...props} />
  ),
  h3: ({ className, ...props }: ComponentProps<'h3'>) => (
    <h3 className={cn('text-xl font-semibold mt-6 mb-3', className)} {...props} />
  ),
  h4: ({ className, ...props }: ComponentProps<'h4'>) => (
    <h4 className={cn('text-lg font-semibold mt-4 mb-2', className)} {...props} />
  ),
  p: ({ className, ...props }: ComponentProps<'p'>) => (
    <p className={cn('leading-relaxed mb-4', className)} {...props} />
  ),
  a: ({ className, ...props }: ComponentProps<'a'>) => (
    <a className={cn('text-primary hover:underline underline-offset-4', className)} {...props} />
  ),
  ul: ({ className, ...props }: ComponentProps<'ul'>) => (
    <ul className={cn('list-disc list-inside mb-4 space-y-2', className)} {...props} />
  ),
  ol: ({ className, ...props }: ComponentProps<'ol'>) => (
    <ol className={cn('list-decimal list-inside mb-4 space-y-2', className)} {...props} />
  ),
  li: ({ className, ...props }: ComponentProps<'li'>) => (
    <li className={cn('', className)} {...props} />
  ),
  blockquote: ({ className, ...props }: ComponentProps<'blockquote'>) => (
    <blockquote className={cn('border-l-4 border-primary pl-4 italic text-muted-foreground mb-4', className)} {...props} />
  ),
  code: ({ className, ...props }: ComponentProps<'code'>) => (
    <code className={cn('bg-muted px-1 py-0.5 rounded text-sm font-mono', className)} {...props} />
  ),
  pre: ({ className, ...props }: ComponentProps<'pre'>) => (
    <pre className={cn('bg-muted p-4 rounded-lg overflow-x-auto mb-4', className)} {...props} />
  ),
  hr: ({ className, ...props }: ComponentProps<'hr'>) => (
    <Separator className={cn('my-8', className)} {...props} />
  ),
  img: ({ className, alt, ...props }: ComponentProps<'img'>) => (
    <img className={cn('rounded-lg w-full mb-4', className)} alt={alt || ''} {...props} />
  ),
  table: ({ className, ...props }: ComponentProps<'table'>) => (
    <div className="mb-4">
      <table className={cn('w-full border-collapse border border-border', className)} {...props} />
    </div>
  ),
  th: ({ className, ...props }: ComponentProps<'th'>) => (
    <th className={cn('border border-border px-4 py-2 text-left font-semibold', className)} {...props} />
  ),
  td: ({ className, ...props }: ComponentProps<'td'>) => (
    <td className={cn('border border-border px-4 py-2', className)} {...props} />
  ),
  // Custom components
  Callout: ({ className, children, ...props }: ComponentProps<'div'> & { children: React.ReactNode }) => (
    <Card className={cn('bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800 mb-4', className)} {...props}>
      <CardContent className="p-4">
        {children}
      </CardContent>
    </Card>
  ),
  Warning: ({ className, children, ...props }: ComponentProps<'div'> & { children: React.ReactNode }) => (
    <Card className={cn('bg-yellow-50 border-yellow-200 dark:bg-yellow-950 dark:border-yellow-800 mb-4', className)} {...props}>
      <CardContent className="p-4">
        {children}
      </CardContent>
    </Card>
  ),
  Info: ({ className, children, ...props }: ComponentProps<'div'> & { children: React.ReactNode }) => (
    <Card className={cn('bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800 mb-4', className)} {...props}>
      <CardContent className="p-4">
        {children}
      </CardContent>
    </Card>
  ),
  Tag: ({ children, ...props }: ComponentProps<'span'> & { children: React.ReactNode }) => (
    <Badge variant="secondary" className="mr-2 mb-2" {...props}>
      {children}
    </Badge>
  ),
};

export function MDXContent({ content }: MDXContentProps) {
  return (
    <div className="prose prose-gray dark:prose-invert max-w-none">
      <MDXRemote source={content} components={components} />
    </div>
  )
}
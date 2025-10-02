import Link from 'next/link';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Author } from '@/types/content';

interface AuthorBioProps {
  author: Author;
  variant?: 'compact' | 'detailed' | 'card';
  showSocial?: boolean;
  className?: string;
}

export function AuthorBio({ 
  author, 
  variant = 'compact', 
  showSocial = true,
  className 
}: AuthorBioProps) {
  if (variant === 'compact') {
    return (
      <div className={cn('flex items-center space-x-3', className)}>
        <Avatar className="h-10 w-10">
          <AvatarImage src={author.avatar} alt={author.name} />
          <AvatarFallback>
            {author.name.split(' ').map(n => n[0]).join('').toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div>
          <Link 
            href={`/authors/${author.slug}`}
            className="font-medium text-foreground hover:text-primary transition-colors"
          >
            {author.name}
          </Link>
          <p className="text-sm text-muted-foreground line-clamp-1">
            {author.bio}
          </p>
        </div>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <Card className={cn('p-6', className)}>
        <CardContent className="p-0">
          <div className="flex items-start space-x-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={author.avatar} alt={author.name} />
              <AvatarFallback className="text-lg">
                {author.name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <Link 
                href={`/authors/${author.slug}`}
                className="text-lg font-semibold text-foreground hover:text-primary transition-colors"
              >
                {author.name}
              </Link>
              <p className="text-muted-foreground mt-1 line-clamp-3">
                {author.bio}
              </p>
              {showSocial && author.social && (
                <div className="flex items-center space-x-4 mt-3">
                  {author.social.twitter && (
                    <a
                      href={author.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Twitter
                    </a>
                  )}
                  {author.social.linkedin && (
                    <a
                      href={author.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      LinkedIn
                    </a>
                  )}
                  {author.social.website && (
                    <a
                      href={author.social.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Website
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Detailed variant
  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex items-center space-x-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src={author.avatar} alt={author.name} />
          <AvatarFallback className="text-xl">
            {author.name.split(' ').map(n => n[0]).join('').toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div>
          <Link 
            href={`/authors/${author.slug}`}
            className="text-xl font-bold text-foreground hover:text-primary transition-colors"
          >
            {author.name}
          </Link>
          <p className="text-muted-foreground mt-1">
            {author.bio}
          </p>
        </div>
      </div>
      
      {showSocial && author.social && (
        <div className="flex items-center space-x-6 pt-2 border-t">
          {author.social.twitter && (
            <a
              href={author.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Twitter
            </a>
          )}
          {author.social.linkedin && (
            <a
              href={author.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>
          )}
          {author.social.website && (
            <a
              href={author.social.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Website
            </a>
          )}
        </div>
      )}
    </div>
  );
}
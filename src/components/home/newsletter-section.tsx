'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { 
  useScrollAnimation, 
  fadeInUpVariants, 
  scaleInVariants 
} from '@/lib/animations';

interface NewsletterSectionProps {
  className?: string;
}

export function NewsletterSection({ className }: NewsletterSectionProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { ref, controls, variants } = useScrollAnimation(fadeInUpVariants, 0.1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    
    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
        setEmail('');
      } else {
        // Handle error (you could show a toast message here)
        console.error('Subscription failed:', data.error);
        alert(data.error || 'Failed to subscribe. Please try again.');
      }
    } catch (error) {
      console.error('Network error:', error);
      alert('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <motion.section 
        ref={ref}
        animate={controls}
        initial="hidden"
        variants={variants}
        className={cn('py-16 bg-primary text-primary-foreground', className)}
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={scaleInVariants}
            className="max-w-2xl mx-auto"
          >
            <Card className="bg-primary/10 backdrop-blur-sm border-primary/20">
              <CardContent className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                >
                  <CheckCircle className="h-16 w-16 mx-auto mb-4 text-primary-foreground" />
                </motion.div>
                <h2 className="font-serif text-2xl font-bold mb-4">
                  Thank You for Subscribing!
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  You've successfully subscribed to our newsletter. Check your inbox for a confirmation email.
                </p>
                <Button 
                  variant="secondary" 
                  onClick={() => setIsSubmitted(false)}
                  className="bg-background text-foreground hover:bg-background/90"
                >
                  Subscribe Another Email
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.section>
    );
  }

  return (
    <motion.section 
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={variants}
      className={cn('py-16 bg-primary text-primary-foreground', className)}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div 
            variants={fadeInUpVariants}
            className="space-y-4"
          >
            <Mail className="h-12 w-12 mx-auto text-primary-foreground/80" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight">
              Stay Informed
            </h2>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Get the latest articles and insights delivered straight to your inbox. 
              Join thousands of readers who trust our journalism.
            </p>
          </motion.div>

          <motion.div
            variants={scaleInVariants}
            className="max-w-2xl mx-auto"
          >
            <Card className="bg-primary/10 backdrop-blur-sm border-primary/20">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-primary-foreground">
                  Subscribe to Our Newsletter
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="flex-1 bg-background/50 border-primary/30 text-foreground placeholder:text-muted-foreground"
                    />
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button 
                        type="submit" 
                        disabled={isLoading || !email}
                        className="bg-background text-primary hover:bg-background/90 font-medium"
                      >
                        {isLoading ? (
                          <div className="flex items-center space-x-2">
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                            <span>Subscribing...</span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <span>Subscribe</span>
                            <Send className="h-4 w-4" />
                          </div>
                        )}
                      </Button>
                    </motion.div>
                  </div>
                </form>
                
                <div className="flex items-center justify-center space-x-6 text-sm text-primary-foreground/60 pt-4 border-t border-primary/20">
                  <span>Weekly digest</span>
                  <span>•</span>
                  <span>No spam</span>
                  <span>•</span>
                  <span>Unsubscribe anytime</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div 
            variants={fadeInUpVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12"
          >
            {[
              { value: '50K+', label: 'Subscribers' },
              { value: '100+', label: 'Articles Monthly' },
              { value: '95%', label: 'Open Rate' },
              { value: '4.8★', label: 'Reader Rating' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-2xl font-bold text-primary-foreground">{stat.value}</div>
                <div className="text-sm text-primary-foreground/80">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
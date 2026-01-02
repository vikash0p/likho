'use client';

import { Search, Sparkles, Filter, Clock, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface SearchEmptyStateProps {
  recentSearches: string[];
  onSearchClick?: (term: string) => void;
  onClearRecent?: () => void;
}

export const SearchEmptyState = ({ recentSearches, onSearchClick, onClearRecent }: SearchEmptyStateProps) => {
  const [showTips, setShowTips] = useState(true);

  return (
    <div className='min-h-[70vh] px-4 py-8'>
      <div className='max-w-4xl mx-auto'>
        {/* Header */}
        <div className='text-center mb-10'>
          <div className='relative inline-block mb-4'>
            <Search className='h-12 w-12 text-primary relative' />
          </div>
          <h1 className='text-2xl sm:text-3xl font-bold mb-3'>Search Your Notes</h1>
          <p className='text-muted-foreground max-w-md mx-auto'>Type in the search bar above to find notes by title, content, or tags</p>
        </div>

        {/* Search Tips */}
        {showTips && (
          <Card className='mb-8'>
            <CardHeader className='pb-3'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <Sparkles className='h-5 w-5 text-primary' />
                  <CardTitle className='text-base'>Search Tips</CardTitle>
                </div>
                <Button variant='ghost' size='sm' onClick={() => setShowTips(false)} className='text-muted-foreground hover:text-foreground'>
                  Hide
                </Button>
              </div>
              <CardDescription>Make the most out of your search experience</CardDescription>
            </CardHeader>
            <CardContent>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <Card className='bg-secondary/50'>
                  <CardContent className='pt-6'>
                    <div className='flex items-start gap-3'>
                      <Zap className='h-4 w-4 text-amber-500 mt-1 flex-shrink-0' />
                      <div>
                        <p className='font-medium text-sm'>Quick Search</p>
                        <p className='text-xs text-muted-foreground'>Search by keywords, phrases, or partial matches</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className='bg-secondary/50'>
                  <CardContent className='pt-6'>
                    <div className='flex items-start gap-3'>
                      <Filter className='h-4 w-4 text-purple-500 mt-1 flex-shrink-0' />
                      <div>
                        <p className='font-medium text-sm'>Filter Results</p>
                        <p className='text-xs text-muted-foreground'>Use quotes for exact matches</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recent Searches */}
        {recentSearches.length > 0 && (
          <Card className='mb-8'>
            <CardHeader className='pb-3'>
              <div className='flex items-center gap-2'>
                <Clock className='h-5 w-5 text-muted-foreground' />
                <CardTitle className='text-base'>Recent Searches</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className='flex flex-wrap gap-2'>
                {recentSearches.map((term, index) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
<Button key={index} variant='outline' size='sm' onClick={() => onSearchClick?.(term)} className='rounded-full'>
                    <Search className='h-3 w-3 mr-2' />
                    {term}
                  </Button>
                ))}
                <Button variant='ghost' size='sm' onClick={onClearRecent} className='text-muted-foreground'>
                  Clear all
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Features Grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          <Card>
            <CardHeader>
              <Search className='h-6 w-6 text-primary mb-2' />
              <CardTitle className='text-base'>Full Text Search</CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-sm text-muted-foreground'>Search through all your notes' content and titles</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Filter className='h-6 w-6 text-primary mb-2' />
              <CardTitle className='text-base'>Smart Filtering</CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-sm text-muted-foreground'>Results are ranked by relevance</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Zap className='h-6 w-6 text-primary mb-2' />
              <CardTitle className='text-base'>Instant Results</CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-sm text-muted-foreground'>See results as you type with debouncing</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

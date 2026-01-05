'use client';

import { useState,  } from 'react';
import { Search, Sparkles, Filter, Clock, Zap } from '@/src/assets/icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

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
        <div className='mb-10 text-center'>
          <div className='relative inline-block mb-4'>
            <Search className='relative w-12 h-12 text-primary' />
          </div>
          <h1 className='mb-3 text-2xl font-bold sm:text-3xl'>Search Your Notes</h1>
          <p className='max-w-md mx-auto text-muted-foreground'>Type in the search bar above to find notes by title, content, or tags</p>
        </div>

        {showTips && (
          <Card className='mb-8'>
            <CardHeader className='pb-3'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <Sparkles className='w-5 h-5 text-primary' />
                  <CardTitle className='text-base'>Search Tips</CardTitle>
                </div>
                <Button variant='ghost' size='sm' onClick={() => setShowTips(false)} className='text-muted-foreground hover:text-foreground'>
                  Hide
                </Button>
              </div>
              <CardDescription>Make the most out of your search experience</CardDescription>
            </CardHeader>
            <CardContent>
              <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                <Card className='bg-secondary/50'>
                  <CardContent className='pt-6'>
                    <div className='flex items-start gap-3'>
                      <Zap className='w-4 h-4 mt-1 shrink-0 text-amber-500' />
                      <div>
                        <p className='text-sm font-medium'>Quick Search</p>
                        <p className='text-xs text-muted-foreground'>Search by keywords, phrases, or partial matches</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className='bg-secondary/50'>
                  <CardContent className='pt-6'>
                    <div className='flex items-start gap-3'>
                      <Filter className='w-4 h-4 mt-1 text-purple-500 shrink-0' />
                      <div>
                        <p className='text-sm font-medium'>Filter Results</p>
                        <p className='text-xs text-muted-foreground'>Use quotes for exact matches</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        )}

        {recentSearches.length > 0 && (
          <Card className='mb-8'>
            <CardHeader className='pb-3'>
              <div className='flex items-center gap-2'>
                <Clock className='w-5 h-5 text-muted-foreground' />
                <CardTitle className='text-base'>Recent Searches</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className='flex flex-wrap gap-2'>
                {recentSearches.map((term, index) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
<Button key={index} variant='outline' size='sm' onClick={() => onSearchClick?.(term)} className='rounded-full'>
                    <Search className='w-3 h-3 mr-2' />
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

        <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
          <Card>
            <CardHeader>
              <Search className='w-6 h-6 mb-2 text-primary' />
              <CardTitle className='text-base'>Full Text Search</CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-sm text-muted-foreground'>Search through all your notes' content and titles</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Filter className='w-6 h-6 mb-2 text-primary' />
              <CardTitle className='text-base'>Smart Filtering</CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-sm text-muted-foreground'>Results are ranked by relevance</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Zap className='w-6 h-6 mb-2 text-primary' />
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

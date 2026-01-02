'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import { useSearchState } from '@/src/store/zustand/useSearchState';

import { useSearchNotesQuery } from '@/src/store/redux-toolkit/api/notesApi';
// components
import { SearchEmptyState } from '@/components/search/SearchEmptyState';
import { SearchErrorState } from '@/components/search/SearchErrorState';
import { SearchNoResults } from '@/components/search/SearchNoResults';
import { SearchResultsHeader } from '@/components/search/SearchResultsHeader';
import NotesLoading from '@/components/utils/loading/NotesLoading';
import NotesCard from '@/components/utils/card/NotesCard';

const SearchPage = () => {
  const { search, debouncedSearch, setSearch } = useSearchState();
  const { user } = useUser();
  const userId = user?.user._id as string;
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved).slice(0, 5));
    }
  }, []);

  // Save search to recent searches
  // biome-ignore lint/correctness/useExhaustiveDependencies: <ignore>
  useEffect(() => {
    if (debouncedSearch.trim() && !recentSearches.includes(debouncedSearch)) {
      const updated = [debouncedSearch, ...recentSearches.slice(0, 4)];
      setRecentSearches(updated);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
    }
  }, [debouncedSearch]);

  const { data, isLoading, isFetching, isError, isSuccess } = useSearchNotesQuery(
    {
      userId,
      keyword: debouncedSearch,
    },
    {
      skip: !debouncedSearch,
    },
  );

  const notes = data?.data || [];

  // Handler functions
  const handleRecentSearchClick = (term: string) => {
    setSearch(term);
  };

  const handleClearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  const handleClearSearch = () => {
    setSearch('');
  };

  const handleRetry = () => {
    window.location.reload();
  };

  if (!search.trim()) {
    return <SearchEmptyState
    recentSearches={recentSearches}
    onSearchClick={handleRecentSearchClick}
    onClearRecent={handleClearRecentSearches} />;
  }



  if (isError) {
    return <SearchErrorState onRetry={handleRetry} />;
  }

  if (isSuccess && notes.length === 0) {
    return <SearchNoResults searchTerm={debouncedSearch} onClearSearch={handleClearSearch} />;
  }

  return (
    <div className='pb-24 lg:py-5 px-3'>
      <div className='max-w-6xl mx-auto'>
        <SearchResultsHeader searchTerm={debouncedSearch} resultsCount={notes.length} />

        <section className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4   '>
          {isLoading || isFetching ? <NotesLoading /> : isSuccess && notes.map((note, index) => <NotesCard key={note._id} index={index} note={note} />)}
        </section>
      </div>
    </div>
  );
};

export default SearchPage;

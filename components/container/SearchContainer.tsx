'use client';

import { useCallback, useEffect, useSyncExternalStore } from 'react';

import { SearchEmptyState } from '@/components/search/SearchEmptyState';
import { SearchErrorState } from '@/components/search/SearchErrorState';
import { SearchNoResults } from '@/components/search/SearchNoResults';
import { SearchResultsHeader } from '@/components/search/SearchResultsHeader';

import NotesCard from '@/components/utils/card/NotesCard';
import NotesLoading from '@/components/utils/loading/NotesLoading';

import { useSearchNotesQuery } from '@/src/store/redux-toolkit/api/notesApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import { useSearchState } from '@/src/store/zustand/useSearchState';

const STORAGE_KEY = 'recentSearches';
const RECENT_SEARCHES_EVENT = 'recent-searches-update';

const EMPTY_SEARCHES: string[] = [];

let cachedRecentSearches: string[] | null = null;

const readRecentSearches = (): string[] => {
  
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return EMPTY_SEARCHES;

    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) return EMPTY_SEARCHES;

    return parsed.filter((item): item is string => typeof item === 'string').slice(0, 5);
  } catch {
    return EMPTY_SEARCHES;
  }
};

const getRecentSearchesSnapshot = (): string[] => {
  if (typeof window === 'undefined') {
    return EMPTY_SEARCHES;
  }

  if (cachedRecentSearches === null) {
    cachedRecentSearches = readRecentSearches();
  }

  return cachedRecentSearches;
};

const getServerSnapshot = (): string[] => EMPTY_SEARCHES;

const subscribeRecentSearches = (callback: () => void) => {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const handleStorageChange = () => {
    cachedRecentSearches = readRecentSearches();
    callback();
  };

  const handleLocalUpdate = () => {
    callback();
  };

  window.addEventListener('storage', handleStorageChange);
  window.addEventListener(RECENT_SEARCHES_EVENT, handleLocalUpdate);

  return () => {
    window.removeEventListener('storage', handleStorageChange);
    window.removeEventListener(RECENT_SEARCHES_EVENT, handleLocalUpdate);
  };
};

const saveRecentSearches = (searches: string[]) => {
  cachedRecentSearches = searches;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(searches));
  } catch {
    // Storage may be unavailable.
  }

  window.dispatchEvent(new Event(RECENT_SEARCHES_EVENT));
};

const clearRecentSearches = () => {
  cachedRecentSearches = [];

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage may be unavailable.
  }

  window.dispatchEvent(new Event(RECENT_SEARCHES_EVENT));
};

const SearchContainer = () => {
  const { search, debouncedSearch, setSearch } = useSearchState();
  const { userId } = useUser();

  const recentSearches = useSyncExternalStore(subscribeRecentSearches, getRecentSearchesSnapshot, getServerSnapshot);

  useEffect(() => {
    const term = debouncedSearch.trim();

    if (!term) return;

    const updated = [term, ...recentSearches.filter(item => item !== term)].slice(0, 5);

    const hasChanged = updated.length !== recentSearches.length || updated.some((item, index) => item !== recentSearches[index]);

    if (hasChanged) {
      saveRecentSearches(updated);
    }
  }, [debouncedSearch, recentSearches]);

  const { data, isLoading, isFetching, isError, isSuccess } = useSearchNotesQuery(
    {
      userId,
      keyword: debouncedSearch,
    },
    {
      skip: !debouncedSearch.trim() || !userId,
    },
  );

  const notes = data?.data ?? [];

  const handleRecentSearchClick = useCallback(
    (term: string) => {
      setSearch(term);
    },
    [setSearch],
  );

  const handleClearRecentSearches = useCallback(() => {
    clearRecentSearches();
  }, []);

  const handleClearSearch = useCallback(() => {
    setSearch('');
  }, [setSearch]);

  const handleRetry = useCallback(() => {
    window.location.reload();
  }, []);

  if (!search.trim()) {
    return <SearchEmptyState recentSearches={recentSearches} onSearchClick={handleRecentSearchClick} onClearRecent={handleClearRecentSearches} />;
  }

  if (isError) {
    return <SearchErrorState onRetry={handleRetry} />;
  }

  if (isSuccess && notes.length === 0) {
    return <SearchNoResults searchTerm={debouncedSearch} onClearSearch={handleClearSearch} />;
  }

  return (
    <div className='px-3 pb-24 lg:py-5'>
      <div className='mx-auto max-w-6xl'>
        <SearchResultsHeader searchTerm={debouncedSearch} resultsCount={notes.length} />

        <section className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
          {isLoading || isFetching ? <NotesLoading /> : isSuccess && notes.map((note, index) => <NotesCard key={note._id} index={index} note={note} />)}
        </section>
      </div>
    </div>
  );
};

export default SearchContainer;

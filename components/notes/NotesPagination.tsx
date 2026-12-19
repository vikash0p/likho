'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { useNotes } from '@/src/store/hooks/useNotes';
import { useNotesFilterStore } from '@/src/store/zustand/useNotesFilterStore';
import PaginationSkeleton from './PaginationSkeleton';

const NotesPagination = () => {
  const { notesBottomData, isLoading, isFetching } = useNotes();
  const { currentPage, setPage } = useNotesFilterStore();

  const searchParams = useSearchParams();
  const router = useRouter();

  const pageFromUrl = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    if (pageFromUrl !== currentPage) {
      setPage(pageFromUrl);
    }
  }, [pageFromUrl, currentPage, setPage]);

  const totalPages = notesBottomData?.pages ?? 0;
  const firstVisiblePage = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
  const visiblePages = Array.from({ length: Math.min(5, totalPages) }, (_, index) => firstVisiblePage + index);
  const lastVisiblePage = visiblePages[visiblePages.length - 1] ?? 0;

  const updatePage = (page: number) => {
    if (!notesBottomData) return;
    if (page < 1 || page > notesBottomData.pages) return;

    setPage(page);
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(page));
    router.push(`?${params.toString()}`, { scroll: false });
    window.scrollTo(0, 0);
  };

  if (!notesBottomData || notesBottomData.pages <= 1) return null;

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious onClick={() => updatePage(currentPage - 1)} className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'} />
        </PaginationItem>

        {firstVisiblePage > 1 && (
          <>
            <PaginationItem>
              <PaginationLink onClick={() => updatePage(1)} isActive={currentPage === 1}>
                1
              </PaginationLink>
            </PaginationItem>
            {firstVisiblePage > 2 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
          </>
        )}

        {isLoading || isFetching ? (
          <PaginationItem>
            <PaginationSkeleton />
          </PaginationItem>
        ) : (
          visiblePages.map(pageNum => {
            return (
              <PaginationItem key={pageNum}>
                <PaginationLink onClick={() => updatePage(pageNum)} isActive={currentPage === pageNum} className='cursor-pointer'>
                  {pageNum}
                </PaginationLink>
              </PaginationItem>
            );
          })
        )}

        {lastVisiblePage < notesBottomData.pages && (
          <>
            {lastVisiblePage < notesBottomData.pages - 1 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
            <PaginationItem>
              <PaginationLink onClick={() => updatePage(notesBottomData.pages)} isActive={currentPage === notesBottomData.pages}>
                {notesBottomData.pages}
              </PaginationLink>
            </PaginationItem>
          </>
        )}

        <PaginationItem>
          <PaginationNext
            onClick={() => updatePage(currentPage + 1)}
            className={currentPage === notesBottomData.pages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export default NotesPagination;

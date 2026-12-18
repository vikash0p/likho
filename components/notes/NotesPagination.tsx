'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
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
import PaginationSkeleton from '../utils/loading/PaginationSkeleton';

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

  const updatePage = (page: number) => {
    if (!notesBottomData) return;
    if (page < 1 || page > notesBottomData.pages) return;

    setPage(page);
    router.push(`?page=${page}`, { scroll: false });
    window.scrollTo(0, 0);
  };

  if (!notesBottomData || notesBottomData.pages <= 1) return null;

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious onClick={() => updatePage(currentPage - 1)} className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'} />
        </PaginationItem>

        {isLoading || isFetching ? (
          <PaginationItem>
            <PaginationSkeleton />
          </PaginationItem>
        ) : (
          Array.from({ length: notesBottomData.pages }, (_, i) => {
            const pageNum = i + 1;
            return (
              <PaginationItem key={pageNum}>
                <PaginationLink onClick={() => updatePage(pageNum)} isActive={currentPage === pageNum} className="cursor-pointer" >
                  {pageNum}
                </PaginationLink>
              </PaginationItem>
            );
          })
        )}

        {notesBottomData.pages > 5 && currentPage < notesBottomData.pages - 2 && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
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

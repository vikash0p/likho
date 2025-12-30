'use client';
/** biome-ignore-all lint/suspicious/noArrayIndexKey: <ignore> */

import { useTransition } from 'react';
import { Button } from '../ui/button';
import { Spinner } from '@/components/ui/spinner';

import { useGetAllFoldersByUserIdQuery } from '@/src/store/redux-toolkit/api/notesApi';
import { useNotesFilterStore } from '@/src/store/zustand/useNotesFilterStore';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import { FolderSkeleton } from "../utils/loading/FolderSkeleton";

const NotesFolderSideBar = () => {
  const { user } = useUser();
  const userId = user?.user._id ?? '';

  const { data: foldersData, isLoading } = useGetAllFoldersByUserIdQuery(userId);

  const { setFolder, setPage, selectedFolder } = useNotesFilterStore();
  const [isPending, startTransition] = useTransition();

  if (isLoading) {
    return <FolderSkeleton />;
  }

  if (!foldersData || foldersData.data.length === 0) return null;

  const folderList = Array.from(new Set(['All Notes', ...foldersData.data]));

  const handleFolderChange = (folderName: string) => {
    startTransition(() => {
      setFolder(folderName);
      setPage(1);
    });
  };

  return (
    <section className='max-h-72 overflow-y-auto pr-1 scrollbar-hide'>
      <div className='flex flex-col gap-1'>
        {folderList.map(folderName => {
          const isActive = selectedFolder === folderName;
          const isLoadingItem = isPending && isActive;

          return (
            <Button
              key={folderName}
              onClick={() => handleFolderChange(folderName)}
              disabled={isLoadingItem}
              variant={selectedFolder === folderName ? 'default' : 'ghost'}
              className='px-4 py-2 rounded-md whitespace-nowrap snap-start flex justify-between items-center'>
              <span className='truncate'>{folderName}</span>

              {isLoadingItem && <Spinner className='h-4 w-4 shrink-0 ' />}
            </Button>
          );
        })}
      </div>
    </section>
  );
};

export default NotesFolderSideBar;

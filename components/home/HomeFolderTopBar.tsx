'use client';
/** biome-ignore-all lint/suspicious/noArrayIndexKey: <ignore> */
import { useGetAllFoldersByUserIdQuery } from '@/src/store/redux-toolkit/api/notesApi';
import { Button } from '../ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useNotesFilterStore } from '@/src/store/zustand/useNotesFilterStore';
import { useTransition } from 'react';
import { useUser } from "@/src/store/redux-toolkit/hooks";

const FolderSkeleton = () => (
  <div className='flex gap-4 mb-4 overflow-x-auto pb-2 scrollbar-hide'>
    {Array.from({ length: 10 }).map((_, index) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: <ignore>
      <Skeleton key={index} className='h-9 w-[110px] rounded-md shrink-0' />
    ))}
  </div>
);

const HomeFolderTopBar = () => {
  const {user}=useUser()
  const userId = user?.user._id ?? '';
  const { data: foldersData, isLoading,isSuccess } = useGetAllFoldersByUserIdQuery(userId);
  const { setFolder, setPage, selectedFolder } = useNotesFilterStore();
  const [isPending, startTransition] = useTransition();

  const hasFolderData = isSuccess && foldersData && foldersData.data.length > 0;

  if (isLoading ) {
    return (
      <section>
        <FolderSkeleton />
      </section>
    );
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
    <section>
      <div className='flex gap-4 mb-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide h-fit'>

        {folderList.map(folderName => (
          <Button
            key={folderName}
            disabled={isPending && selectedFolder === folderName}
            onClick={() => handleFolderChange(folderName)}
            variant={selectedFolder === folderName ? 'default' : 'outline'}
            className='px-4 py-2 rounded-md whitespace-nowrap snap-start'>
            {folderName}
          </Button>
        ))}
      </div>
    </section>
  );
};

export default HomeFolderTopBar;

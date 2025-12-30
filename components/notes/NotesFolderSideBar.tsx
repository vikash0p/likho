'use client';

/** biome-ignore-all lint/suspicious/noArrayIndexKey: <ignore> */

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, Folder, FolderOpen, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

import { useGetAllFoldersByUserIdQuery } from '@/src/store/redux-toolkit/api/notesApi';
import { useNotesFilterStore } from '@/src/store/zustand/useNotesFilterStore';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import { Skeleton } from '@/components/ui/skeleton';
import useNavigationHook from '@/src/store/hooks/useNavigationHook';

const NotesFolderDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { user } = useUser();
  const userId = user?.user._id ?? '';
  const { data: foldersData, isLoading } = useGetAllFoldersByUserIdQuery(userId);
  const { setFolder, setPage, selectedFolder, } = useNotesFilterStore();
  const { router } = useNavigationHook();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleFolderSelect = (folderName: string) => {
    setFolder(folderName);
    setPage(1);
    router.push(`/notes?page=1&folder=${folderName}`, { scroll: false });
    setIsOpen(false);
  };

  const folderList = ['All Notes', ...(foldersData?.data || [])];

  if (isLoading) {
    return (
      <div className='w-full'>
        <Skeleton className='h-10 w-full' />
      </div>
    );
  }

  return (
    <div className='relative w-full' ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type='button'
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-full flex items-center justify-between px-3 py-2 mt-2',
          'border rounded-md bg-muted',
          'transition-all duration-200 focus:outline-none ',
          'text-sm',
        )}>
        <div className='flex items-center gap-2 flex-1 min-w-0'>
          {selectedFolder === 'All Notes' ? (
            <FolderOpen className='h-4 w-4 text-primary-foreground ' />
          ) : (
            <Folder className='h-4 w-4 text-primary-foreground ' />
          )}
          <span className='truncate text-left'>{selectedFolder || 'All Notes'}</span>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className=' ml-2'>
          <ChevronDown className='h-4 w-4 text-muted-foreground' />
        </motion.div>
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className='absolute top-full left-0 right-0 mt-1 z-50 bg-muted border rounded-md shadow-lg '>
            {/* Folder List */}
            <div className='py-1 max-h-64 overflow-y-auto scrollbar-hide'>
              {folderList.map((folder, index) => (
                <motion.button
                  key={folder}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  // whileHover={{ backgroundColor: 'rgba(0,0,0,0.05)' }}
                  className={cn(
                    'w-full px-3 py-2.5 text-sm flex items-center gap-3 hover:bg-primary ',
                    'cursor-pointer text-left transition-colors',
                    (selectedFolder === folder || (!selectedFolder && folder === 'All Notes')) && 'bg-accent font-medium',
                  )}
                  onClick={() => handleFolderSelect(folder)}>
                  {folder === 'All Notes' ? (
                    <FolderOpen className='h-4 w-4 text-primary-foreground ' />
                  ) : (
                    <Folder className='h-4 w-4 text-primary-foreground ' />
                  )}
                  <span className='truncate flex-1'>{folder}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotesFolderDropdown;

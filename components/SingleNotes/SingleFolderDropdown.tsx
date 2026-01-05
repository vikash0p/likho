'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Folder, FolderOpen, Plus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useGetAllFoldersByUserIdQuery } from '@/src/store/redux-toolkit/api/notesApi';
import { useUser } from '@/src/store/redux-toolkit/hooks';
import { Skeleton } from '@/components/ui/skeleton';
import { useNoteEditorStore } from '@/src/store/zustand/useNoteEditorStore';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

const SingleFolderDropdown = () => {

  const { folder, setField } = useNoteEditorStore();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { user } = useUser();
  const userId = user?.user._id ?? '';
  const { data, isLoading, refetch } = useGetAllFoldersByUserIdQuery(userId);

  const folders: string[] = data?.data ?? [];

  const filteredFolders = folders.filter(f => f.toLowerCase().includes(query.toLowerCase()));

  const exactMatch = folders.some(f => f.toLowerCase() === query.trim().toLowerCase());

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) {
        setIsOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const selectFolder = (name: string) => {
    setField('folder', name);
    setIsOpen(false);
    setQuery('');
  };

  const createFolder = () => {
    if (!query.trim()) return;
    setField('folder', query.trim());
    setIsOpen(false);
    setQuery('');
    setTimeout(() => refetch(), 100);
  };

  if (isLoading) {
    return <Skeleton className='h-10 w-full max-w-sm' />;
  }

  return (
    <div ref={dropdownRef} className='relative w-full max-w-sm'>
      <button
        type='button'
        onClick={() => setIsOpen(v => !v)}
        className={cn(
          'w-full flex items-center justify-between px-4 py-2.5 border-2 rounded-lg',
          'text-sm transition-all',
          isOpen && 'border-primary ring-1 ring-primary/20',
          !folder && 'text-muted-foreground',
        )}>
        <div className='flex items-center gap-2 truncate'>
          {folder ? <Folder className='w-4 h-4 text-primary' /> : <FolderOpen className='w-4 h-4' />}
          <span className='truncate'>{folder || 'Select folder'}</span>
        </div>
        <ChevronDown className={cn('w-4 h-4 transition-transform', isOpen && 'rotate-180')} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className='absolute z-50 mt-2 w-full rounded-xl border bg-popover shadow-xl'>
            {/* SINGLE INPUT */}
            <div className='p-4 border-b'>
              <Input
                ref={inputRef}
                placeholder='Search or create folder…'
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    if (exactMatch) {
                      const foundFolder = folders.find(f => f.toLowerCase() === query.trim().toLowerCase());
                      if (foundFolder) {
                        selectFolder(foundFolder);
                      }
                    } else {
                      createFolder();
                    }
                  }
                }}
                className='h-9 text-sm flex-1 bg-background focus-visible:ring-0 focus-visible:ring-offset-0 focus:border-primary focus:ring-primary'
              />
            </div>

            {/* LIST */}
            <div className='max-h-60 overflow-y-auto p-2 space-y-1'>
              {filteredFolders.map(item => (
                <button
                  type='button'
                  key={item}
                  onClick={() => selectFolder(item)}
                  className={cn(
                    'w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm',
                    'hover:bg-accent',
                    item === folder && 'bg-primary/10 text-primary',
                  )}>
                  <div className='flex items-center gap-2 truncate'>
                    <Folder className='w-4 h-4' />
                    <span className='truncate'>{item}</span>
                  </div>
                  {item === folder && <Check className='w-4 h-4 text-primary' />}
                </button>
              ))}

              {/* CREATE ACTION */}
              {query && !exactMatch && (
                <Button variant='ghost' className='w-full justify-start gap-2 text-sm' onClick={createFolder}>
                  <Plus className='w-4 h-4' />
                  Create “{query}”
                </Button>
              )}

              {!filteredFolders.length && !query && <p className='py-6 text-center text-sm text-muted-foreground'>No folders yet</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SingleFolderDropdown;

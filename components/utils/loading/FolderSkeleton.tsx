'use client';
import { Skeleton } from "@/components/ui/skeleton";

export  const FolderSkeleton = () => (
  <div className='flex flex-col gap-2 py-2'>
    {Array.from({ length: 6 }).map((_, index) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: <ignore>
      <Skeleton key={index} className='h-9 w-full rounded-md' />
    ))}
  </div>
);

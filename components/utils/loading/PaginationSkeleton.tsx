import { Skeleton } from '@/components/ui/skeleton';

const PaginationSkeleton = () => {
  return (
    <div className='flex items-center gap-2'>
      {Array.from({ length: 3 }).map((_, i) => {
        const pageNum = i + 1;
        return <Skeleton key={pageNum} className='h-9 w-9 rounded-md' />;
      })}
    </div>
  );
};

export default PaginationSkeleton;

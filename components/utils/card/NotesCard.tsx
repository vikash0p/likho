/** biome-ignore-all assist/source/organizeImports: <ignore> */
'use client';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Star, Pin } from 'lucide-react';
import type { INote } from '@/src/types/notes.types';
import { formatDate } from '@/src/utils/formatDate';
import { useCardBackgroundColor } from '@/src/store/hooks/useCardBackgroundColor';
import { FaStar } from 'react-icons/fa6';
import { MdPushPin, MdEditSquare, MdDelete } from 'react-icons/md';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface NotesCardProps {
  note: INote;
  index: number;
}

const NotesCard: React.FC<NotesCardProps> = ({ note, index }) => {
  const { cardBackgroundColor } = useCardBackgroundColor({ index });
  return (
    <Card
      className='
    relative
    cursor-pointer
    shadow-md
    transition-all
    duration-300
    ease-out
    hover:-translate-y-1
    hover:scale-[1.02]
    hover:shadow-xl
    dark:hover:shadow-black/40
  '
      style={{ backgroundColor: cardBackgroundColor, cursor: 'pointer', borderColor: cardBackgroundColor }}>
      <CardHeader>
        <CardTitle>{note.title || 'No title'} </CardTitle>
        <CardDescription>
          <div className='flex items-center gap-1 text-[10px]'>
            <Calendar size={12} className='mb-1' />
            <span>{formatDate(note.updatedAt)}</span>
          </div>
        </CardDescription>
        <CardAction>
          <div className='flex flex-row items-center gap-1.5'>
            <button type='button'>{note.isPinned ? <MdPushPin size={18} className='text-green-500' /> : <Pin size={18} className='' />}</button>
            <button type='button'>{note.isFavourite ? <FaStar size={18} className='text-yellow-500' /> : <Star size={18} />}</button>
          </div>
        </CardAction>
      </CardHeader>
      <CardContent className='min-h-[120px]'>
        <p className='text-muted-foreground line-clamp-3'>{note.content || 'No content'} </p>
      </CardContent>
      <div className='flex items-center justify-between w-full absolute bottom-4 px-6 '>
        <Button variant='destructive' size={'sm'} className='flex items-center gap-1 text-xs  cursor-pointer '>
          <MdDelete size={18} className='mb-1' />
        </Button>
        <Link href={`/notes/${note._id}`} className='flex items-center gap-1 text-xs text-yellow-500 hover:underline'>
          <MdEditSquare size={14} className='' />
          <p>Edit Note</p>
        </Link>
      </div>
    </Card>
  );
};

export default NotesCard;

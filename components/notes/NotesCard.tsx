'use client';
import Link from 'next/link';
import DeleteButton from '@/components/notes/DeleteButton';
import FavouriteButton from '@/components/notes/FavouriteButton';
import PinnedButton from '@/components/notes/PinnedButton';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MdEditSquare } from '@/src/assets/icons';
import { useCardBackgroundColor, useNavigationHook } from '@/src/store/hooks';
import type { INote } from '@/src/types/notes.types';
import { formatDate } from '@/src/utils/formatDate';

interface NotesCardProps {
  note: INote;
}

const NotesCard: React.FC<NotesCardProps> = ({ note }) => {
  const { cardBackgroundColor } = useCardBackgroundColor({ noteId: note._id });
  const { pathname } = useNavigationHook();

  return (
    <Card
      className='group relative flex h-full min-h-[245px] flex-col overflow-hidden rounded-2xl border p-0 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg'
      style={{ backgroundColor: cardBackgroundColor, borderColor: cardBackgroundColor }}>
      <CardHeader className='gap-3 px-5 pb-2 pt-5'>
        <CardTitle className='line-clamp-2 min-h-5 text-base font-semibold leading-6'>{note.title || 'No title'}</CardTitle>
        <CardDescription>
          <div className='flex items-center gap-1.5 text-xs'>
            <Calendar size={13} />
            <span>{formatDate(note.updatedAt)}</span>
          </div>
        </CardDescription>
        <CardAction>
          <div className='flex flex-row items-center gap-1.5'>
            {(pathname === '/notes' || pathname === '/notes/favourite') && <FavouriteButton isFavourite={note.isFavourite} id={note._id} />}

            {(pathname === '/notes' || pathname === '/notes/pinned') && <PinnedButton isPinned={note.isPinned} id={note._id} />}
          </div>
        </CardAction>
      </CardHeader>
      <CardContent className='flex-1 px-5 pb-4'>
        <p className='line-clamp-4 break-words text-sm leading-6 text-muted-foreground'>{note.content || 'No content'}</p>
      </CardContent>
      <div className='mt-auto flex items-center justify-between border-t border-foreground/10 px-5 py-3'>
        <DeleteButton id={note._id} />
        <Link href={`/notes/${note._id}`} className='inline-flex min-h-9 items-center gap-1.5 rounded-md text-xs font-medium text-primary transition-colors hover:text-primary/80 hover:underline'>
          <MdEditSquare size={15} />
          <span>Open note</span>
        </Link>
      </div>
    </Card>
  );
};

export default NotesCard;

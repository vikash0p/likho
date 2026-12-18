'use client';
import { MdPushPin, Pin} from '@/src/assets/icons';
import { useAppToast } from "@/src/store/hooks";
import { useTogglePinMutation } from '@/src/store/redux-toolkit/api/notesApi';
import { useUser } from "@/src/store/redux-toolkit/hooks";
import { getErrorMessage } from "@/src/utils";

const PinnedButton = ({ isPinned, id }: { isPinned: boolean; id: string }) => {

  const {userId}=useUser();
  const [togglePin, { isLoading }] = useTogglePinMutation();
  const { showToast } = useAppToast();

  const PinToggleHandler = async () => {
    if (!id) return;

    try {
      await togglePin({ id, userId }).unwrap();
      showToast('Note pinned successfully', 'success');
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    }
  };

  return (
    <button
      type='button'
      onClick={PinToggleHandler}
      disabled={isLoading}
      aria-label='Toggle favourite'
      className='transition-transform hover:scale-110 disabled:opacity-50'>
      {isPinned ? <MdPushPin size={20} className='dark:text-green-500' /> : <Pin size={18} className='' />}
    </button>
  );
};

export default PinnedButton;

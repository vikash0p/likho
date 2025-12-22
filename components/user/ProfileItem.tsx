import { useAppToast } from '../../src/store/hooks/useAppToast';
import { Button } from "../ui/button";

type ProfileItemProps = {
  label: string;
  value: string;
  icon?: React.ReactNode;
  status?: 'success' | 'warning' | 'error' | 'info';
  copyable?: boolean;
};

const ProfileItem = ({ label, value, icon, status, copyable = false }: ProfileItemProps) => {
  const {showToast} = useAppToast();
  const statusColors = {
    success: 'text-green-600 bg-green-50 border-green-100',
    warning: 'text-amber-600 bg-amber-50 border-amber-100',
    error: 'text-red-600 bg-red-50 border-red-100',
    info: 'text-blue-600 bg-blue-50 border-blue-100',
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    showToast('Copied to clipboard', 'success');
  };

  return (
    <div className={`rounded-xl border p-4 bg-background hover:bg-accent/50 transition-colors ${status ? statusColors[status] : ''}`}>
      <div className='flex items-center justify-between mb-2'>
        <div className='flex items-center gap-2'>
          {icon}
          <p className='text-xs font-medium text-muted-foreground'>{label}</p>
        </div>
        {copyable && (
          <Button variant='ghost' size='sm' className='h-6 px-2 text-xs' onClick={handleCopy}>
            Copy
          </Button>
        )}
      </div>
      <p className='font-medium text-base truncate'>{value}</p>
    </div>
  );
};

export default ProfileItem;
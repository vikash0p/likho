import { Label } from '@/components/ui/label';

type LabelWithStarProps = {
  htmlFor?: string;
  label: string;
  required?: boolean;
};

export const ReusableLabelWithStar = ({ htmlFor, label, required = false }: LabelWithStarProps) => {
  return (
    <Label htmlFor={htmlFor} className='flex items-center gap-1'>
      {label}
      {required && <span className='text-red-500'>*</span>}
    </Label>
  );
};

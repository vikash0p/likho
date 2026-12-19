import { Card, CardContent } from '../../ui/card';

type StatCardProps = {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  children?: React.ReactNode;
};

const StatCard = ({ title, value, description, icon, color, children }: StatCardProps) => (
  <Card className=' border'>
    <CardContent className='pt-6'>
      <div className='flex items-center justify-between mb-2'>
        <h4 className='font-medium text-sm text-muted-foreground'>{title}</h4>
        <div className={color}>{icon}</div>
      </div>
      <p className='text-2xl font-bold'>{value}</p>
      <p className='text-xs text-muted-foreground mt-1'>{description}</p>
      {children}
    </CardContent>
  </Card>
);

export default StatCard;

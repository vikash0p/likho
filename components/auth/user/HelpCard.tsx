import Link from 'next/link';
import { Button } from '../../ui/button';
import { Card, CardContent } from '../../ui/card';

type HelpCardProps = {
  title: string;
  description: string;
  link: string;
  linkText: string;
};

const HelpCard = ({ title, description, link, linkText }: HelpCardProps) => (
  <Card className='border hover:border-primary/30 transition-colors'>
    <CardContent className='pt-6'>
      <h4 className='font-semibold mb-2'>{title}</h4>
      <p className='text-sm text-muted-foreground mb-4'>{description}</p>
      <Button variant='outline' size='sm' asChild>
        <Link href={link}>{linkText}</Link>
      </Button>
    </CardContent>
  </Card>
);

export default HelpCard;

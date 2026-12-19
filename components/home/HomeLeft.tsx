

import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, FileText, Notebook, Shield, Sparkles, Zap } from '@/src/assets/icons';

const HomeLeft = () => {
  return (
    <div className='relative mx-auto w-full max-w-xl lg:w-1/2'>
      <div className='relative'>
        <Card className='relative max-w-md p-6 mx-auto transform shadow-2xl md:rotate-2'>
          <CardContent className='p-0'>
            <div className='flex items-center gap-3 mb-4'>
              <Notebook className='w-8 h-8 text-primary' />
              <span className='text-xl font-bold'>My Notes</span>
            </div>

            <div className='space-y-4'>
              <Card className='bg-primary/10 border-primary/20'>
                <CardContent className='p-3'>
                  <div className='flex items-center gap-2 mb-1'>
                    <CheckCircle className='w-4 h-4 text-green-500' />
                    <span className='font-medium'>Meeting Notes</span>
                    <span className='ml-auto text-xs text-muted-foreground'>Today</span>
                  </div>
                  <p className='text-sm text-muted-foreground'>Discussed Q3 roadmap with the team...</p>
                </CardContent>
              </Card>

              <Card className='bg-yellow-500/10 border-yellow-500/20'>
                <CardContent className='p-3'>
                  <div className='flex items-center gap-2 mb-1'>
                    <FileText className='w-4 h-4 text-yellow-600 dark:text-yellow-500' />
                    <span className='font-medium'>Project Ideas</span>
                    <span className='ml-auto text-xs text-muted-foreground'>Yesterday</span>
                  </div>
                  <p className='text-sm text-muted-foreground'>New features for the mobile app...</p>
                </CardContent>
              </Card>

              <Card className='bg-purple-500/10 border-purple-500/20'>
                <CardContent className='p-3'>
                  <div className='flex items-center gap-2 mb-1'>
                    <Sparkles className='w-4 h-4 text-purple-500' />
                    <span className='font-medium'>Creative Writing</span>
                    <span className='ml-auto text-xs text-muted-foreground'>2 days ago</span>
                  </div>
                  <p className='text-sm text-muted-foreground'>Started drafting a short story...</p>
                </CardContent>
              </Card>
            </div>
          </CardContent>

          <div className='absolute p-3 rounded-full shadow-lg -top-4 -right-4 bg-primary text-primary-foreground'>
            <Zap className='w-6 h-6' />
          </div>
        </Card>

        <Card className='absolute hidden max-w-xs p-5 transform shadow-xl md:block -bottom-6 -right-6 -rotate-3'>
          <CardContent className='p-0'>
            <div className='flex items-center gap-2 mb-3'>
              <Shield className='w-5 h-5 text-green-500' />
              <span className='font-bold'>A place for your ideas</span>
            </div>
            <p className='mb-3 text-sm text-muted-foreground'>Keep thoughtful notes organized and close by.</p>
            <div className='flex items-center gap-1'>
              <div className='w-2 h-2 bg-green-500 rounded-full'></div>
              <div className='w-8 h-2 bg-green-500 rounded-full'></div>
              <div className='w-4 h-2 bg-green-300 rounded-full'></div>
              <span className='ml-auto text-xs text-muted-foreground'>Ready to write</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Background blobs */}
      <div className='absolute w-40 h-40 rounded-full -z-10 top-10 -left-10 bg-primary/20 opacity-20 blur-3xl'></div>
      <div className='absolute rounded-full -z-10 bottom-10 right-10 w-60 h-60 bg-purple-500/20 opacity-20 blur-3xl'></div>
    </div>
  );
};

export default HomeLeft;

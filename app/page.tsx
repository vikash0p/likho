'use client';
import { Notebook, ArrowRight, CheckCircle, FileText, Sparkles, Shield, Users, Zap } from '@/src/assets/icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { useUser } from '@/src/store/redux-toolkit/hooks';

const ModernNotesHero = () => {
  const { isAuthenticated } = useUser();

  return (
    <div className='min-h-[calc(100vh-4.5rem)] flex items-center justify-center p-4 md:p-8 '>
      <div className='w-full mx-auto max-w-7xl'>
        <div className='flex flex-col items-center gap-8 lg:flex-row lg:gap-12'>
          <div className='relative hidden w-full lg:w-1/2 lg:block'>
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
                    <span className='font-bold'>Secure Notes</span>
                  </div>
                  <p className='mb-3 text-sm text-muted-foreground'>All your notes are encrypted and secure.</p>
                  <div className='flex items-center gap-1'>
                    <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                    <div className='w-8 h-2 bg-green-500 rounded-full'></div>
                    <div className='w-4 h-2 bg-green-300 rounded-full'></div>
                    <span className='ml-auto text-xs text-muted-foreground'>100% secure</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Decorative background elements */}
            <div className='absolute w-40 h-40 rounded-full -z-10 top-10 -left-10 bg-primary/20 opacity-20 blur-3xl'></div>
            <div className='absolute rounded-full -z-10 bottom-10 right-10 w-60 h-60 bg-purple-500/20 opacity-20 blur-3xl'></div>
          </div>

          <div className='w-full lg:w-1/2 lg:pl-8'>
            {/* Badge */}
            <div className='inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-primary/10 text-primary'>
              <Sparkles className='w-4 h-4' />
              <span className='text-sm font-medium'>Introducing Notes 2.0</span>
            </div>

            <h1 className='mb-6 text-3xl font-bold md:text-5xl xl:text-6xl'>
              Organize Your
              <span className='block text-transparent bg-clip-text bg-linear-to-r from-primary to-purple-600'>Thoughts & Ideas</span>
            </h1>

            <p className='max-w-2xl mb-8 md:text-xl text-muted-foreground'>
              A modern, intuitive notes app that helps you capture, organize, and share your ideas seamlessly. Everything you need in one beautiful workspace.
            </p>

            <div className='grid grid-cols-1 gap-4 mb-10 sm:grid-cols-2'>
              <div className='flex items-center gap-3'>
                <Card className='p-2 rounded-lg bg-primary/10'>
                  <CheckCircle className='w-5 h-5 text-primary' />
                </Card>
                <span className='text-foreground'>Sync across all devices</span>
              </div>

              <div className='flex items-center gap-3'>
                <Card className='p-2 rounded-lg bg-purple-500/10'>
                  <Users className='w-5 h-5 text-purple-500' />
                </Card>
                <span className='text-foreground'>Real-time collaboration</span>
              </div>

              <div className='flex items-center gap-3'>
                <Card className='p-2 rounded-lg bg-green-500/10'>
                  <Shield className='w-5 h-5 text-green-500' />
                </Card>
                <span className='text-foreground'>End-to-end encryption</span>
              </div>

              <div className='flex items-center gap-3'>
                <Card className='p-2 rounded-lg bg-yellow-500/10'>
                  <Zap className='w-5 h-5 text-yellow-500' />
                </Card>
                <span className='text-foreground'>Lightning fast search</span>
              </div>
            </div>

            <div className='flex flex-col gap-4 sm:flex-row group '>
              {isAuthenticated ? (
                <Button
                  size='lg'
                  className='flex items-center gap-2 px-6 text-white transition-all bg-linear-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90'>
                  <Link href={'/notes/add'} className='flex items-center gap-2'>
                    <span>Start Taking Notes Free</span>
                    <ArrowRight className='transition-transform h-7 w-7 group-hover:translate-x-1' />
                  </Link>
                </Button>
              ) : (
                <Button size='lg' className='flex items-center gap-2 px-6 text-white transition-all bg-red-500 hover:from-primary/90 hover:to-purple-600/90'>
                  <Link href={'/login'} className='flex items-center gap-2'>
                    <span>Login to Start</span>
                    <ArrowRight className='transition-transform h-7 w-7 group-hover:translate-x-1' />
                  </Link>
                </Button>
              )}
            </div>

            <div className='flex items-center gap-4 mt-10'>
              <div className='flex -space-x-3'>
                <div className='w-10 h-10 bg-blue-200 border-2 border-white rounded-full'></div>
                <div className='w-10 h-10 bg-purple-200 border-2 border-white rounded-full'></div>
                <div className='w-10 h-10 bg-green-200 border-2 border-white rounded-full'></div>
                <div className='flex items-center justify-center w-10 h-10 bg-yellow-200 border-2 border-white rounded-full'>
                  <span className='text-xs font-bold text-black'>+2.5K</span>
                </div>
              </div>
              <div>
                <p className='font-medium '>Trusted by thousands of creators</p>
                <p className='text-sm text-muted-foreground'>Join our community today</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModernNotesHero;

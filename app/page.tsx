'use client';
import React from 'react';
import { Notebook, ArrowRight, CheckCircle, FileText, Sparkles, Shield, Users, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from "next/link";
import { useUser } from "@/src/store/redux-toolkit/hooks";

const ModernNotesHero = () => {
  const {isAuthenticated}=useUser();
  return (
    <div className='min-h-[calc(100vh-4.5rem)] flex items-center justify-center p-4 md:p-8'>
      <div className='max-w-7xl w-full mx-auto'>
        <div className='flex flex-col lg:flex-row items-center gap-8 lg:gap-12'>
          {/* Left Side - Images with decorative elements */}
          <div className='w-full lg:w-1/2 relative'>
            <div className='relative'>
              {/* Main notebook image - Using shadcn Card */}
              <Card className='relative p-6 transform rotate-2 max-w-md mx-auto shadow-2xl'>
                <CardContent className='p-0'>
                  <div className='flex items-center gap-3 mb-4'>
                    <Notebook className='h-8 w-8 text-primary' />
                    <span className='text-xl font-bold'>My Notes</span>
                  </div>

                  <div className='space-y-4'>
                    <Card className='bg-primary/10 border-primary/20'>
                      <CardContent className='p-3'>
                        <div className='flex items-center gap-2 mb-1'>
                          <CheckCircle className='h-4 w-4 text-green-500' />
                          <span className='font-medium'>Meeting Notes</span>
                          <span className='text-xs text-muted-foreground ml-auto'>Today</span>
                        </div>
                        <p className='text-sm text-muted-foreground'>Discussed Q3 roadmap with the team...</p>
                      </CardContent>
                    </Card>

                    <Card className='bg-yellow-500/10 border-yellow-500/20'>
                      <CardContent className='p-3'>
                        <div className='flex items-center gap-2 mb-1'>
                          <FileText className='h-4 w-4 text-yellow-600 dark:text-yellow-500' />
                          <span className='font-medium'>Project Ideas</span>
                          <span className='text-xs text-muted-foreground ml-auto'>Yesterday</span>
                        </div>
                        <p className='text-sm text-muted-foreground'>New features for the mobile app...</p>
                      </CardContent>
                    </Card>

                    <Card className='bg-purple-500/10 border-purple-500/20'>
                      <CardContent className='p-3'>
                        <div className='flex items-center gap-2 mb-1'>
                          <Sparkles className='h-4 w-4 text-purple-500' />
                          <span className='font-medium'>Creative Writing</span>
                          <span className='text-xs text-muted-foreground ml-auto'>2 days ago</span>
                        </div>
                        <p className='text-sm text-muted-foreground'>Started drafting a short story...</p>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>

                {/* Decorative elements */}
                <div className='absolute -top-4 -right-4 bg-primary text-primary-foreground rounded-full p-3 shadow-lg'>
                  <Zap className='h-6 w-6' />
                </div>
              </Card>

              {/* Floating image/card on the side */}
              <Card className='hidden md:block absolute -bottom-6 -right-6 p-5 max-w-xs transform -rotate-3 shadow-xl'>
                <CardContent className='p-0'>
                  <div className='flex items-center gap-2 mb-3'>
                    <Shield className='h-5 w-5 text-green-500' />
                    <span className='font-bold'>Secure Notes</span>
                  </div>
                  <p className='text-sm text-muted-foreground mb-3'>All your notes are encrypted and secure.</p>
                  <div className='flex items-center gap-1'>
                    <div className='h-2 w-2 rounded-full bg-green-500'></div>
                    <div className='h-2 w-8 rounded-full bg-green-500'></div>
                    <div className='h-2 w-4 rounded-full bg-green-300'></div>
                    <span className='text-xs text-muted-foreground ml-auto'>100% secure</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Decorative background elements */}
            <div className='absolute -z-10 top-10 -left-10 w-40 h-40 bg-primary/20 rounded-full opacity-20 blur-3xl'></div>
            <div className='absolute -z-10 bottom-10 right-10 w-60 h-60 bg-purple-500/20 rounded-full opacity-20 blur-3xl'></div>
          </div>

          {/* Right Side - Content */}
          <div className='w-full lg:w-1/2 lg:pl-8'>
            {/* Badge */}
            <div className='inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6'>
              <Sparkles className='h-4 w-4' />
              <span className='text-sm font-medium'>Introducing Notes 2.0</span>
            </div>

            {/* Heading */}
            <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-6'>
              Organize Your
              <span className='block text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600'>Thoughts & Ideas</span>
            </h1>

            {/* Subheading */}
            <p className='text-xl text-muted-foreground mb-8 max-w-2xl'>
              A modern, intuitive notes app that helps you capture, organize, and share your ideas seamlessly. Everything you need in one beautiful workspace.
            </p>

            {/* Features list */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10'>
              <div className='flex items-center gap-3'>
                <Card className='bg-primary/10 p-2 rounded-lg'>
                  <CheckCircle className='h-5 w-5 text-primary' />
                </Card>
                <span className='text-foreground'>Sync across all devices</span>
              </div>

              <div className='flex items-center gap-3'>
                <Card className='bg-purple-500/10 p-2 rounded-lg'>
                  <Users className='h-5 w-5 text-purple-500' />
                </Card>
                <span className='text-foreground'>Real-time collaboration</span>
              </div>

              <div className='flex items-center gap-3'>
                <Card className='bg-green-500/10 p-2 rounded-lg'>
                  <Shield className='h-5 w-5 text-green-500' />
                </Card>
                <span className='text-foreground'>End-to-end encryption</span>
              </div>

              <div className='flex items-center gap-3'>
                <Card className='bg-yellow-500/10 p-2 rounded-lg'>
                  <Zap className='h-5 w-5 text-yellow-500' />
                </Card>
                <span className='text-foreground'>Lightning fast search</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className='flex flex-col sm:flex-row gap-4 group  '>
              {isAuthenticated ? (
                <Button
                  size='lg'
                  className='px-6 flex items-center gap-2 bg-linear-to-r from-primary to-purple-600 text-white hover:from-primary/90 hover:to-purple-600/90 transition-all'>
                  <Link href={'/notes'} className='flex items-center gap-2'>
                    <span>Start Taking Notes Free</span>
                    <ArrowRight className='h-7 w-7 group-hover:translate-x-1 transition-transform' />
                  </Link>
                </Button>
              ) : (
                <Button
                  size='lg'
                  className='px-6 flex items-center gap-2 bg-red-500 text-white hover:from-primary/90 hover:to-purple-600/90 transition-all'>
                  <Link href={'/login'} className='flex items-center gap-2'>
                    <span>Login to Start</span>
                    <ArrowRight className='h-7 w-7 group-hover:translate-x-1 transition-transform' />
                  </Link>
                </Button>
              )}
            </div>

            {/* Trust indicator */}
            <div className='mt-10 flex items-center gap-4'>
              <div className='flex -space-x-3'>
                <div className='h-10 w-10 rounded-full bg-blue-200 border-2 border-white'></div>
                <div className='h-10 w-10 rounded-full bg-purple-200 border-2 border-white'></div>
                <div className='h-10 w-10 rounded-full bg-green-200 border-2 border-white'></div>
                <div className='h-10 w-10 rounded-full bg-yellow-200 border-2 border-white flex items-center justify-center'>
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

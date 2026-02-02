'use client';
import { Heart,  } from '@/src/assets/icons';

const Footer = () => {

  const currentYear = new Date().getFullYear();

  return (
    <footer className='py-6 mb-24 md:py-8 lg:mb-0'>
      <div className='px-4 mx-auto max-w-7xl sm:px-6 lg:px-8'>
        <div className='flex flex-col items-center justify-between gap-4 md:flex-row'>
          <div className='text-sm text-center text-gray-600 dark:text-gray-400 md:text-base md:text-left'>
            <p>
              © {currentYear} <span className='font-mono font-semibold text-gray-800 dark:text-gray-200'>Likho</span>. All rights reserved.
            </p>
          </div>

          <div className='flex items-center gap-6'>
            <a
              href='/terms'
              className='text-sm text-gray-600 transition-colors duration-200 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 md:text-base'>
              Terms of Service
            </a>
            <a
              href='/privacy'
              className='text-sm text-gray-600 transition-colors duration-200 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 md:text-base'>
              Privacy Policy
            </a>
            <a
              href='/cookies'
              className='text-sm text-gray-600 transition-colors duration-200 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 md:text-base'>
              Cookie Policy
            </a>
          </div>
        </div>

        <div className='mt-4 text-center md:mt-6'>
          <p className='flex items-center justify-center gap-1 text-xs text-gray-500 dark:text-gray-500 md:text-sm'>
            Made with
            <Heart className='w-3 h-3 text-red-500 animate-pulse' fill='currentColor' />
            by the Likho team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

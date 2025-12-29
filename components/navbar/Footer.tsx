import React from 'react';
import { Heart, Shield, Sparkles } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className=' py-6 md:py-8'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
          {/* Copyright text */}
          <div className='text-gray-600 dark:text-gray-400 text-sm md:text-base text-center md:text-left'>
            <p>
              © {currentYear} <span className='font-semibold font-mono text-gray-800 dark:text-gray-200'>Likho</span>. All rights reserved.
            </p>
          </div>

          {/* Terms and Privacy links */}
          <div className='flex items-center gap-6'>
            <a
              href='/terms'
              className='text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 text-sm md:text-base transition-colors duration-200'>
              Terms of Service
            </a>
            <a
              href='/privacy'
              className='text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 text-sm md:text-base transition-colors duration-200'>
              Privacy Policy
            </a>
            <a
              href='/cookies'
              className='text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 text-sm md:text-base transition-colors duration-200'>
              Cookie Policy
            </a>
          </div>
        </div>

        {/* Optional: Made with love */}
        <div className='mt-4 md:mt-6 text-center'>
          <p className='text-gray-500 dark:text-gray-500 text-xs md:text-sm flex items-center justify-center gap-1'>
            Made with
            <Heart className='h-3 w-3 text-red-500 animate-pulse' fill='currentColor' />
            by the Likho team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

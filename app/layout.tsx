import type { Metadata } from 'next';
import { Aldrich } from 'next/font/google';
import './globals.css';
import GlobalLayout from '@/components/global/GlobalLayout';

// Load Aldrich font
const aldrich = Aldrich({
  variable: '--font-aldrich',
  subsets: ['latin'],
  weight: ['400'], // Aldrich has only 400 weight
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Likho',
  description: 'Likho is a simple, fast, and private app to write and organize notes.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={`${aldrich.className} antialiased bg-background text-foreground px-2 scroll-smooth `}>
        <GlobalLayout  >
          {children}
          </GlobalLayout>
      </body>
    </html>
  );
}

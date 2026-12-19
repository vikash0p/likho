import './globals.css';
import type { Metadata } from 'next';
import GlobalLayout from '@/components/global-layout/GlobalLayout';
import { aldrich } from '@/src/assets/fonts';

export const metadata: Metadata = {
  title: 'Likho',
  description: 'Likho is a simple, fast, and private app to write and organize notes.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={`${aldrich.className} min-h-svh antialiased bg-background text-foreground scroll-smooth`}>
        <GlobalLayout>{children}</GlobalLayout>
      </body>
    </html>
  );
}

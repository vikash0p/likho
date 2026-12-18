import './globals.css';
import type { Metadata } from 'next';
import GlobalLayout from '@/components/global/GlobalLayout';
import { LayoutMetaData } from '@/components/metadata/LayoutMetaData';
import { aldrich } from '@/src/assets/fonts';

export const metadata: Metadata = LayoutMetaData;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={`${aldrich.className} antialiased bg-background text-foreground px-2 scroll-smooth `}>
        <GlobalLayout>{children}</GlobalLayout>
      </body>
    </html>
  );
}

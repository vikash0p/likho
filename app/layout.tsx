import type { Metadata } from 'next';
import { Orbitron } from 'next/font/google';
import './globals.css';
import GlobalLayout from '@/components/global/GlobalLayout';

// Load Orbitron font
const orbitron = Orbitron({
  variable: '--font-orbitron',
  subsets: ['latin'],
  weight: ['400',  ], // add more weights if needed
  display:'swap',

});

export const metadata: Metadata = {
  title: 'Likho',
  description: 'Likho is a simple, fast, and private app to write and organize notes.',
};

export default function RootLayout({children,}: Readonly<{ children: React.ReactNode}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={`${orbitron.className}  antialiased bg-background text-foreground px-2 scroll-smooth `}>
        <GlobalLayout>{children}</GlobalLayout>
      </body>
    </html>
  );
}

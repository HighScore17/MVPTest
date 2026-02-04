import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/lib/cart';
import MiniCart from '@/components/MiniCart';
import Link from 'next/link';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Mini-MVP',
  description: 'MVP',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
      >
        <CartProvider>
          <header>
            <Link href='/'><h1>Mini Store</h1></Link>
            <MiniCart />
          </header>
          <main>{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
